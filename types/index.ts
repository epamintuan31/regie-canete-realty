export type PropertyType = 'house' | 'land' | 'condo' | 'commercial' | 'lot';
export type PropertyStatus = 'available' | 'sold' | 'reserved' | 'negotiable';
export type ListingType = 'for_sale' | 'for_rent';

export interface PropertyImage {
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

export interface PropertyLocation {
  address: string;
  city: string;
  province: string;
  lat: number;
  lng: number;
  mapEmbedUrl?: string;
}

export interface PropertyFeatures {
  bedrooms?: number;
  bathrooms?: number;
  garage?: number;
  floors?: number;
  yearBuilt?: number;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  priceLabel?: string;
  type: PropertyType;
  status: PropertyStatus;
  listingType: ListingType;
  location: PropertyLocation;
  lotSize?: number;
  floorArea?: number;
  features?: PropertyFeatures;
  images: PropertyImage[];
  isFeatured: boolean;
  isAvailable: boolean;
  amenities?: string[];
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  viewCount?: number;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  category?: string;
  createdAt: string;
}

export interface FilterOptions {
  search?: string;
  type?: PropertyType | 'all';
  listingType?: ListingType | 'all';
  minPrice?: number;
  maxPrice?: number;
  minLotSize?: number;
  maxLotSize?: number;
  city?: string;
  status?: PropertyStatus | 'all';
  isFeatured?: boolean;
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'oldest' | 'featured';
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PropertyListResponse {
  properties: Property[];
  pagination: PaginationInfo;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin';
}

export interface ContactInquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  propertyId?: string;
  propertyTitle?: string;
  createdAt: string;
}
