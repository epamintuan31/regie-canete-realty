'use client';

import { useState, useRef, useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  createProperty,
  updateProperty,
  uploadPropertyImage,
  deletePropertyImage,
} from '@/services/propertyService';
import type { Property, PropertyImage } from '@/types';
import { cn, PLACEHOLDER_IMAGE, generateId } from '@/lib/utils';
import {
  Upload, X, Star, StarOff, Image as ImageIcon, Save, ArrowLeft, Plus,
} from 'lucide-react';
import toast from 'react-hot-toast';

type FormValues = {
  title: string;
  description: string;
  price: number;
  priceLabel: string;
  type: Property['type'];
  status: Property['status'];
  listingType: Property['listingType'];
  isAvailable: boolean;
  isFeatured: boolean;
  address: string;
  city: string;
  province: string;
  lat: number;
  lng: number;
  lotSize: number;
  floorArea: number;
  bedrooms: number;
  bathrooms: number;
  garage: number;
  floors: number;
  yearBuilt: number;
  amenities: string;
  tags: string;
};

interface PropertyFormProps {
  property?: Property;
}

export default function PropertyForm({ property }: PropertyFormProps) {
  const router = useRouter();
  const [images, setImages] = useState<PropertyImage[]>(property?.images || []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: property?.title || '',
      description: property?.description || '',
      price: property?.price || 0,
      priceLabel: property?.priceLabel || '',
      type: property?.type || 'house',
      status: property?.status || 'available',
      listingType: property?.listingType || 'for_sale',
      isAvailable: property?.isAvailable ?? true,
      isFeatured: property?.isFeatured ?? false,
      address: property?.location?.address || '',
      city: property?.location?.city || '',
      province: property?.location?.province || 'Pampanga',
      lat: property?.location?.lat || 15.1775,
      lng: property?.location?.lng || 120.5955,
      lotSize: property?.lotSize || 0,
      floorArea: property?.floorArea || 0,
      bedrooms: property?.features?.bedrooms || 0,
      bathrooms: property?.features?.bathrooms || 0,
      garage: property?.features?.garage || 0,
      floors: property?.features?.floors || 0,
      yearBuilt: property?.features?.yearBuilt || 0,
      amenities: property?.amenities?.join(', ') || '',
      tags: property?.tags?.join(', ') || '',
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const tempId = property?.id || generateId();
      const urls = await Promise.all(files.map((f) => uploadPropertyImage(f, tempId)));
      const newImages: PropertyImage[] = urls.map((url, i) => ({
        url,
        alt: `Image ${images.length + i + 1}`,
        isPrimary: images.length === 0 && i === 0,
      }));
      setImages((prev) => [...prev, ...newImages]);
      toast.success(`${files.length} image(s) uploaded`);
    } catch {
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const removeImage = async (idx: number) => {
    const img = images[idx];
    try {
      await deletePropertyImage(img.url);
    } catch {}
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (img.isPrimary && next.length > 0) next[0].isPrimary = true;
      return next;
    });
  };

  const setPrimary = (idx: number) => {
    setImages((prev) => prev.map((img, i) => ({ ...img, isPrimary: i === idx })));
  };

  const onSubmit = async (data: FormValues) => {
    if (images.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: data.title,
        description: data.description,
        price: Number(data.price),
        priceLabel: data.priceLabel,
        type: data.type,
        status: data.status,
        listingType: data.listingType,
        isAvailable: data.isAvailable,
        isFeatured: data.isFeatured,
        location: {
          address: data.address,
          city: data.city,
          province: data.province,
          lat: Number(data.lat),
          lng: Number(data.lng),
        },
        lotSize: Number(data.lotSize) || undefined,
        floorArea: Number(data.floorArea) || undefined,
        features: {
          bedrooms: Number(data.bedrooms) || undefined,
          bathrooms: Number(data.bathrooms) || undefined,
          garage: Number(data.garage) || undefined,
          floors: Number(data.floors) || undefined,
          yearBuilt: Number(data.yearBuilt) || undefined,
        },
        amenities: data.amenities ? data.amenities.split(',').map((s) => s.trim()).filter(Boolean) : [],
        tags: data.tags ? data.tags.split(',').map((s) => s.trim()).filter(Boolean) : [],
        images,
        slug: property?.slug || '',
        viewCount: property?.viewCount || 0,
      };

      if (property?.id) {
        await updateProperty(property.id, payload);
        toast.success('Property updated!');
      } else {
        await createProperty(payload);
        toast.success('Property created!');
      }
      router.push('/admin/properties');
    } catch (err) {
      toast.error('Failed to save property');
    } finally {
      setSaving(false);
    }
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="bg-white rounded-2xl p-6 shadow-card space-y-5">
      <h2 className="font-heading font-bold text-lg border-b border-neutral-100 pb-3">{title}</h2>
      {children}
    </div>
  );

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="text-rose-500 text-xs mt-1">{error}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => router.back()} className="p-2 rounded-xl hover:bg-neutral-100 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="font-heading text-3xl font-bold">
            {property ? 'Edit Property' : 'Add New Property'}
          </h1>
          <p className="text-neutral-500 text-sm mt-0.5">
            {property ? `Editing: ${property.title}` : 'Fill in the details below'}
          </p>
        </div>
      </div>

      {/* Basic Info */}
      <Section title="Basic Information">
        <Field label="Property Title *" error={errors.title?.message}>
          <input {...register('title', { required: 'Title is required' })} className="input" placeholder="e.g. Modern 3BR House in Angeles City" />
        </Field>
        <Field label="Description *" error={errors.description?.message}>
          <textarea {...register('description', { required: 'Description is required' })} rows={5} className="input resize-none" placeholder="Describe the property..." />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Price (₱) *" error={errors.price?.message}>
            <input type="number" {...register('price', { required: 'Price is required', min: 1 })} className="input" placeholder="2500000" />
          </Field>
          <Field label="Price Label (optional)">
            <input {...register('priceLabel')} className="input" placeholder="e.g. Negotiable" />
          </Field>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Field label="Property Type">
            <select {...register('type')} className="input">
              <option value="house">House & Lot</option>
              <option value="land">Land</option>
              <option value="lot">Lot Only</option>
              <option value="condo">Condominium</option>
              <option value="commercial">Commercial</option>
            </select>
          </Field>
          <Field label="Status">
            <select {...register('status')} className="input">
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="negotiable">Negotiable</option>
              <option value="sold">Sold</option>
            </select>
          </Field>
          <Field label="Listing Type">
            <select {...register('listingType')} className="input">
              <option value="for_sale">For Sale</option>
              <option value="for_rent">For Rent</option>
            </select>
          </Field>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" {...register('isAvailable')} className="w-5 h-5 rounded accent-brand-600" />
            <span className="text-sm font-medium text-neutral-700">Visible on website</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" {...register('isFeatured')} className="w-5 h-5 rounded accent-brand-600" />
            <span className="text-sm font-medium text-neutral-700">Mark as Featured</span>
          </label>
        </div>
      </Section>

      {/* Location */}
      <Section title="Location">
        <Field label="Address *" error={errors.address?.message}>
          <input {...register('address', { required: 'Address is required' })} className="input" placeholder="123 Sample Street, Barangay, City" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="City *" error={errors.city?.message}>
            <input {...register('city', { required: 'City is required' })} className="input" placeholder="Angeles City" />
          </Field>
          <Field label="Province">
            <input {...register('province')} className="input" placeholder="Pampanga" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Latitude">
            <input type="number" step="any" {...register('lat')} className="input" placeholder="15.1775" />
          </Field>
          <Field label="Longitude">
            <input type="number" step="any" {...register('lng')} className="input" placeholder="120.5955" />
          </Field>
        </div>
      </Section>

      {/* Property Details */}
      <Section title="Property Details">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Field label="Lot Size (sqm)">
            <input type="number" {...register('lotSize')} className="input" placeholder="0" />
          </Field>
          <Field label="Floor Area (sqm)">
            <input type="number" {...register('floorArea')} className="input" placeholder="0" />
          </Field>
          <Field label="Bedrooms">
            <input type="number" {...register('bedrooms')} className="input" placeholder="0" />
          </Field>
          <Field label="Bathrooms">
            <input type="number" {...register('bathrooms')} className="input" placeholder="0" />
          </Field>
          <Field label="Garage">
            <input type="number" {...register('garage')} className="input" placeholder="0" />
          </Field>
          <Field label="Floors">
            <input type="number" {...register('floors')} className="input" placeholder="0" />
          </Field>
          <Field label="Year Built">
            <input type="number" {...register('yearBuilt')} className="input" placeholder="2024" />
          </Field>
        </div>
        <Field label="Amenities (comma-separated)">
          <input {...register('amenities')} className="input" placeholder="Swimming Pool, Security, Parking, Garden" />
        </Field>
        <Field label="Tags (comma-separated)">
          <input {...register('tags')} className="input" placeholder="modern, near-school, investment" />
        </Field>
      </Section>

      {/* Images */}
      <Section title="Property Images">
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-neutral-200 hover:border-brand-400 rounded-xl p-8 text-center cursor-pointer transition-colors group"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
          />
          <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-100 transition-colors">
            {uploading ? (
              <span className="w-5 h-5 border-2 border-brand-400 border-t-brand-600 rounded-full animate-spin" />
            ) : (
              <Upload size={22} className="text-brand-600" />
            )}
          </div>
          <p className="font-medium text-neutral-700 text-sm">
            {uploading ? 'Uploading...' : 'Click to upload images'}
          </p>
          <p className="text-xs text-neutral-400 mt-1">PNG, JPG, WEBP up to 10MB each</p>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 mt-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative group aspect-square">
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                  <Image
                    src={img.url}
                    alt={img.alt || `Image ${idx + 1}`}
                    fill
                    sizes="100px"
                    className="object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE; }}
                  />
                </div>
                {img.isPrimary && (
                  <div className="absolute top-1 left-1 bg-gold-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md z-10">
                    Primary
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 rounded-xl transition-all flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setPrimary(idx)}
                    className="w-7 h-7 bg-gold-500 text-white rounded-lg flex items-center justify-center"
                    title="Set as primary"
                  >
                    <Star size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="w-7 h-7 bg-rose-500 text-white rounded-lg flex items-center justify-center"
                    title="Remove"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Submit */}
      <div className="flex gap-3">
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          {saving ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={17} />}
          {saving ? 'Saving...' : property ? 'Update Property' : 'Create Property'}
        </button>
        <button type="button" onClick={() => router.back()} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
