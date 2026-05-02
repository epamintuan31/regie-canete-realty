'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  getGalleryImages,
  addGalleryImage,
  deleteGalleryImage,
  uploadGalleryImage,
} from '@/services/propertyService';
import { deleteObject, ref } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { Upload, Trash2, X, Images } from 'lucide-react';
import { PLACEHOLDER_IMAGE, cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  category?: string;
  createdAt: string;
}

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('general');
  const [deleting, setDeleting] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => {
    setLoading(true);
    getGalleryImages()
      .then((imgs) => setImages(imgs as GalleryImage[]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const url = await uploadGalleryImage(file);
        await addGalleryImage(url, caption, category);
      }
      toast.success(`${files.length} image(s) added to gallery`);
      setCaption('');
      load();
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleDelete = async (image: GalleryImage) => {
    if (!confirm('Delete this gallery image?')) return;
    setDeleting(image.id);
    try {
      // Try to delete from storage too
      try {
        const storageRef = ref(storage, image.url);
        await deleteObject(storageRef);
      } catch {}
      await deleteGalleryImage(image.id);
      setImages((prev) => prev.filter((i) => i.id !== image.id));
      toast.success('Image deleted');
    } catch {
      toast.error('Failed to delete image');
    } finally {
      setDeleting(null);
    }
  };

  const categories = ['general', 'interior', 'exterior', 'amenities', 'community', 'construction'];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-neutral-900">Gallery</h1>
        <p className="text-neutral-500 mt-1">{images.length} images in gallery</p>
      </div>

      {/* Upload Panel */}
      <div className="bg-white rounded-2xl p-6 shadow-card space-y-4">
        <h2 className="font-heading font-bold text-lg">Upload Images</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Caption (optional)</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Image caption..."
              className="input"
            />
          </div>
          <div>
            <label className="label">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-neutral-200 hover:border-brand-400 rounded-xl p-10 text-center cursor-pointer transition-colors group"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
          <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-100 transition-colors">
            {uploading ? (
              <span className="w-6 h-6 border-2 border-brand-400 border-t-brand-600 rounded-full animate-spin" />
            ) : (
              <Upload size={24} className="text-brand-600" />
            )}
          </div>
          <p className="font-semibold text-neutral-700">
            {uploading ? 'Uploading images...' : 'Click to upload gallery images'}
          </p>
          <p className="text-sm text-neutral-400 mt-1">PNG, JPG, WEBP — multiple files supported</p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="p-6 border-b border-neutral-100">
          <h2 className="font-heading font-bold text-lg">All Gallery Images</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="aspect-square shimmer rounded-xl" />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="p-16 text-center text-neutral-400">
            <Images size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-semibold text-neutral-600">No gallery images yet</p>
            <p className="text-sm mt-1">Upload images above to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-6">
            {images.map((image) => (
              <div key={image.id} className="relative group aspect-square">
                <div className="absolute inset-0 rounded-xl overflow-hidden bg-neutral-100">
                  <Image
                    src={image.url}
                    alt={image.caption || 'Gallery image'}
                    fill
                    sizes="200px"
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                    }}
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => handleDelete(image)}
                    disabled={deleting === image.id}
                    className="w-10 h-10 bg-rose-500 hover:bg-rose-600 text-white rounded-xl flex items-center justify-center transition-colors shadow-lg disabled:opacity-50"
                    title="Delete image"
                  >
                    {deleting === image.id ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                  </button>
                </div>

                {/* Caption & Category */}
                <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {image.caption && (
                    <p className="text-white text-xs font-medium truncate bg-black/60 rounded-lg px-2 py-1">
                      {image.caption}
                    </p>
                  )}
                  {image.category && image.category !== 'general' && (
                    <span className="text-[10px] bg-brand-600 text-white px-2 py-0.5 rounded-full mt-1 inline-block capitalize">
                      {image.category}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
