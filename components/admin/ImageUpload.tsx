
import React, { useRef, useEffect } from 'react';
import { ImagePlus, X } from 'lucide-react';

interface ImageUploadProps {
  file: File | null;
  previewUrl: string | null;
  onChange: (file: File | null, previewUrl: string | null) => void;
  required?: boolean;
  label?: string;
}

const ACCEPT = 'image/jpeg,image/jpg,image/png,image/webp,image/gif';

const ImageUpload: React.FC<ImageUploadProps> = ({
  file,
  previewUrl,
  onChange,
  required = false,
  label = 'Project Image',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileSelect(selected: File | null) {
    if (!selected) return;

    if (!selected.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      alert('Image must be 5 MB or smaller.');
      return;
    }

    if (previewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }

    onChange(selected, URL.createObjectURL(selected));
  }

  function handleClear() {
    if (previewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    onChange(null, null);
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div>
      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
        {label} {required && <span className="text-red-400">*</span>}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
      />

      {previewUrl ? (
        <div className="relative mt-2 rounded-xl overflow-hidden border border-white/10 group">
          <img src={previewUrl} alt="Preview" className="w-full max-h-56 object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-sm font-bold"
            >
              Change Image
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="p-2 bg-red-500/80 hover:bg-red-500 rounded-lg"
            >
              <X size={18} />
            </button>
          </div>
          {file && (
            <p className="absolute bottom-2 left-2 text-[10px] bg-black/70 px-2 py-1 rounded text-gray-300">
              {file.name} ({(file.size / 1024).toFixed(0)} KB)
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full mt-2 py-12 border-2 border-dashed border-white/15 hover:border-violet-500/50 rounded-xl flex flex-col items-center justify-center gap-3 text-gray-500 hover:text-violet-400 transition-all"
        >
          <ImagePlus size={32} />
          <span className="text-sm font-bold">Click to upload image</span>
          <span className="text-xs text-gray-600">JPEG, PNG, WebP, GIF — max 5 MB</span>
        </button>
      )}
    </div>
  );
};

export default ImageUpload;
