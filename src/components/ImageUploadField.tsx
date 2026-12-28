import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { apiRequest, ApiError } from '../lib/api.ts';
import { SafeImage } from './SafeImage.tsx';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  token: string | null;
}

export function ImageUploadField({ label, value, onChange, token }: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await apiRequest<{ url: string }>('/api/admin/upload', {
        method: 'POST',
        token,
        formData,
      });
      onChange(res.url);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... or https://..."
          className="flex-1 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0A0C0A] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#1D7E00] dark:focus:border-[#4DFF14] focus:outline-none focus:ring-2 focus:ring-[#4DFF14]/25"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Upload className="h-4 w-4" />
          {uploading ? 'Uploading…' : 'Upload Image'}
        </button>
      </div>
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
      {value && (
        <div className="h-24 w-36 overflow-hidden rounded-lg border border-slate-200 dark:border-white/10">
          <SafeImage src={value} alt="Preview" fallbackTitle="Preview" className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );
}
