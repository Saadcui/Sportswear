'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  UploadCloud,
  X,
  Plus,
  Loader2,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORY_NAMES,
} from '@/lib/constants';
import { useApp } from './AppProvider';

export default function AdminProductForm({ onCreated, onCancel }) {
  const { showToast } = useApp();
  const fileInputRef = useRef(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORY_NAMES[0]);
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [fabricSpecs, setFabricSpecs] = useState('');
  const [featured, setFeatured] = useState(false);

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleFilesUpload = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (files.length === 0) return;

    setError('');
    setUploading(true);
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = data.error || 'Failed to upload image(s) to Cloudinary.';
        setError(msg);
        showToast(msg, 'error');
      } else {
        setImages((prev) => [...prev, ...(data.images || [])]);
        showToast(`Uploaded ${data.images?.length || 0} image(s) to Cloudinary.`);
      }
    } catch {
      const msg = 'Upload failed due to a network error.';
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFilesUpload(e.dataTransfer.files);
  };

  const removeImage = (publicId) => {
    setImages((prev) => prev.filter((img) => img.public_id !== publicId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a product title.');
      return;
    }
    if (images.length === 0) {
      setError('Please upload at least one product image to Cloudinary.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          category,
          price: Number(price) || 0,
          description: description.trim(),
          fabricSpecs: fabricSpecs.trim(),
          images,
          featured,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = data.error || 'Failed to save product.';
        setError(msg);
        showToast(msg, 'error');
      } else {
        showToast(`Added "${data.product.title}" to catalog!`);
        onCreated?.(data.product);
      }
    } catch {
      setError('Network error while saving product.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E63946]" />
          <span>{error}</span>
        </div>
      )}

      {/* Title & Category */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
            Product Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Vortex Pro Match Soccer Jersey"
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
            Category (11 Lines) *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#E63946]"
          >
            {CATEGORY_NAMES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price & Featured */}
      <div className="grid sm:grid-cols-2 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
            Unit Price (USD) *
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="45.00"
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946]"
          />
        </div>

        <label className="flex items-center gap-3 rounded-lg border border-zinc-300 px-4 py-2.5 cursor-pointer hover:bg-[#F4F4F5] transition-colors">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="w-4 h-4 accent-[#E63946]"
          />
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0F]">
            <Sparkles className="w-3.5 h-3.5 text-[#E63946]" />
            Highlight as Featured Product
          </span>
        </label>
      </div>

      {/* Description & Fabric Specs */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe cut, breathability, sublimation options, and intended sport..."
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] resize-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
            Fabric Specs
          </label>
          <textarea
            rows={3}
            value={fabricSpecs}
            onChange={(e) => setFabricSpecs(e.target.value)}
            placeholder="e.g. 160 GSM Interlock Polyester · 4-Way Stretch · Moisture-Wicking"
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] resize-none"
          />
        </div>
      </div>

      {/* Cloudinary Multi-Image Drag-and-Drop Upload */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
          Product Images (Direct Cloudinary Upload) *
        </label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`rounded-2xl border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
            dragOver
              ? 'border-[#E63946] bg-[#E63946]/5'
              : 'border-zinc-300 bg-[#F4F4F5]/60 hover:border-[#0D0D0F]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => {
              handleFilesUpload(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
          {uploading ? (
            <div className="flex flex-col items-center gap-2 text-[#E63946]">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-bold">Uploading to Cloudinary...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <UploadCloud className="w-9 h-9 text-zinc-500" />
              <p className="text-sm font-bold text-[#0D0D0F]">
                Drag & drop product images here, or click to browse
              </p>
              <p className="text-xs text-zinc-500">
                Supports JPG, PNG, WebP, AVIF (max 8MB each) · Stored securely on Cloudinary
              </p>
            </div>
          )}
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {images.map((img) => (
              <div
                key={img.public_id}
                className="relative aspect-square rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900 group"
              >
                <Image
                  src={img.url}
                  alt="Uploaded preview"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(img.public_id)}
                  aria-label="Remove image"
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#0D0D0F]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-3 rounded-lg border border-zinc-300 text-zinc-700 font-bold text-xs uppercase tracking-wider hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {submitting ? 'Saving Product...' : 'Publish Product'}
        </button>
      </div>
    </form>
  );
}
