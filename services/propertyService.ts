import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  DocumentSnapshot,
  Timestamp,
  increment,
  writeBatch,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import type { Property, FilterOptions, PropertyImage } from '@/types';
import { slugify, generateId } from '@/lib/utils';

const COLLECTION = 'properties';

export async function getProperties(
  filters: FilterOptions = {},
  pageSize = 12,
  lastDoc?: DocumentSnapshot
): Promise<{ properties: Property[]; lastDoc: DocumentSnapshot | null; total: number }> {
  try {
    let q = query(collection(db, COLLECTION));

    if (filters.type && filters.type !== 'all') {
      q = query(q, where('type', '==', filters.type));
    }
    if (filters.listingType && filters.listingType !== 'all') {
      q = query(q, where('listingType', '==', filters.listingType));
    }
    if (filters.status && filters.status !== 'all') {
      q = query(q, where('status', '==', filters.status));
    }
    if (filters.isFeatured !== undefined) {
      q = query(q, where('isFeatured', '==', filters.isFeatured));
    }

    // Sort
    if (filters.sortBy === 'price_asc') {
      q = query(q, orderBy('price', 'asc'));
    } else if (filters.sortBy === 'price_desc') {
      q = query(q, orderBy('price', 'desc'));
    } else if (filters.sortBy === 'oldest') {
      q = query(q, orderBy('createdAt', 'asc'));
    } else {
      q = query(q, orderBy('createdAt', 'desc'));
    }

    if (lastDoc) {
      q = query(q, startAfter(lastDoc));
    }

    q = query(q, limit(pageSize));

    const snapshot = await getDocs(q);
    let properties = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt:
        d.data().createdAt instanceof Timestamp
          ? d.data().createdAt.toDate().toISOString()
          : d.data().createdAt,
      updatedAt:
        d.data().updatedAt instanceof Timestamp
          ? d.data().updatedAt.toDate().toISOString()
          : d.data().updatedAt,
    })) as Property[];

    // Client-side filters
    if (filters.search) {
      const s = filters.search.toLowerCase();
      properties = properties.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.location.city.toLowerCase().includes(s) ||
          p.location.address.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s)
      );
    }
    if (filters.minPrice) {
      properties = properties.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice) {
      properties = properties.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.minLotSize) {
      properties = properties.filter((p) => (p.lotSize || 0) >= filters.minLotSize!);
    }
    if (filters.maxLotSize) {
      properties = properties.filter((p) => (p.lotSize || 0) <= filters.maxLotSize!);
    }
    if (filters.city) {
      properties = properties.filter((p) =>
        p.location.city.toLowerCase().includes(filters.city!.toLowerCase())
      );
    }

    const lastVisible = snapshot.docs[snapshot.docs.length - 1] ?? null;
    return { properties, lastDoc: lastVisible, total: properties.length };
  } catch (error) {
    console.error('Error fetching properties:', error);
    return { properties: [], lastDoc: null, total: 0 };
  }
}

export async function getFeaturedProperties(count = 6): Promise<Property[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isFeatured', '==', true),
      where('isAvailable', '==', true),
      orderBy('createdAt', 'desc'),
      limit(count)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt:
        d.data().createdAt instanceof Timestamp
          ? d.data().createdAt.toDate().toISOString()
          : d.data().createdAt,
      updatedAt:
        d.data().updatedAt instanceof Timestamp
          ? d.data().updatedAt.toDate().toISOString()
          : d.data().updatedAt,
    })) as Property[];
  } catch {
    return [];
  }
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  try {
    const q = query(collection(db, COLLECTION), where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const d = snapshot.docs[0];
    const data = d.data();
    // Increment view count
    await updateDoc(doc(db, COLLECTION, d.id), {
      viewCount: increment(1),
    });
    return {
      id: d.id,
      ...data,
      createdAt:
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : data.createdAt,
      updatedAt:
        data.updatedAt instanceof Timestamp
          ? data.updatedAt.toDate().toISOString()
          : data.updatedAt,
    } as Property;
  } catch {
    return null;
  }
}

export async function getPropertyById(id: string): Promise<Property | null> {
  try {
    const d = await getDoc(doc(db, COLLECTION, id));
    if (!d.exists()) return null;
    const data = d.data();
    return {
      id: d.id,
      ...data,
      createdAt:
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : data.createdAt,
      updatedAt:
        data.updatedAt instanceof Timestamp
          ? data.updatedAt.toDate().toISOString()
          : data.updatedAt,
    } as Property;
  } catch {
    return null;
  }
}

export async function createProperty(
  data: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const slug = slugify(data.title) + '-' + generateId().slice(0, 6);
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...data,
    slug,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
    viewCount: 0,
  });
  return docRef.id;
}

export async function updateProperty(
  id: string,
  data: Partial<Property>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: Timestamp.now(),
  });
}

export async function deleteProperty(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}

export async function uploadPropertyImage(
  file: File,
  propertyId: string
): Promise<string> {
  const ext = file.name.split('.').pop();
  const fileName = `properties/${propertyId}/${generateId()}.${ext}`;
  const storageRef = ref(storage, fileName);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export async function deletePropertyImage(url: string): Promise<void> {
  try {
    const storageRef = ref(storage, url);
    await deleteObject(storageRef);
  } catch {
    // Ignore if already deleted
  }
}

export async function uploadGalleryImage(file: File): Promise<string> {
  const ext = file.name.split('.').pop();
  const fileName = `gallery/${generateId()}.${ext}`;
  const storageRef = ref(storage, fileName);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export async function getGalleryImages() {
  try {
    const q = query(
      collection(db, 'gallery'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt:
        d.data().createdAt instanceof Timestamp
          ? d.data().createdAt.toDate().toISOString()
          : d.data().createdAt,
    }));
  } catch {
    return [];
  }
}

export async function addGalleryImage(
  url: string,
  caption?: string,
  category?: string
): Promise<string> {
  const docRef = await addDoc(collection(db, 'gallery'), {
    url,
    caption: caption || '',
    category: category || 'general',
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function deleteGalleryImage(id: string): Promise<void> {
  await deleteDoc(doc(db, 'gallery', id));
}

export async function getPropertiesStats() {
  try {
    const snapshot = await getDocs(collection(db, COLLECTION));
    const properties = snapshot.docs.map((d) => d.data());
    return {
      total: properties.length,
      available: properties.filter((p) => p.isAvailable).length,
      sold: properties.filter((p) => p.status === 'sold').length,
      featured: properties.filter((p) => p.isFeatured).length,
    };
  } catch {
    return { total: 0, available: 0, sold: 0, featured: 0 };
  }
}
