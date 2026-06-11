
import React, { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { createPortfolioItem, uploadPortfolioImage } from '../../../lib/api';
import ImageUpload from '../ImageUpload';
import type { Category } from '../../../types/category';

interface CreateProjectProps {
  categories: Category[];
  onSuccess: () => void;
  onMessage: (type: 'success' | 'error', text: string) => void;
}

const CreateProject: React.FC<CreateProjectProps> = ({ categories, onSuccess, onMessage }) => {
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [isPublished, setIsPublished] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!categoryId) {
      onMessage('error', 'Select a category.');
      return;
    }
    if (!imageFile) {
      onMessage('error', 'Please upload a project image.');
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = await uploadPortfolioImage(imageFile);
      await createPortfolioItem({
        title,
        image_url: imageUrl,
        category_id: categoryId,
        is_published: isPublished,
      });
      setTitle('');
      setImageFile(null);
      setImagePreview(null);
      setIsPublished(true);
      onMessage('success', 'Project created successfully!');
      onSuccess();
    } catch (err) {
      onMessage('error', err instanceof Error ? err.message : 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-2">Create Project</h2>
      <p className="text-gray-500 text-sm mb-8">Upload an image and add project details.</p>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/10 space-y-5">
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mt-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
            placeholder="Project title"
          />
        </div>

        <ImageUpload
          required
          file={imageFile}
          previewUrl={imagePreview}
          onChange={(file, preview) => {
            setImageFile(file);
            setImagePreview(preview);
          }}
        />

        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Category</label>
          <select
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full mt-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id} className="bg-[#050505]">{cat.name}</option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4 h-4 rounded accent-violet-600"
          />
          <span className="text-sm text-gray-300">Publish on website</span>
        </label>

        <button
          type="submit"
          disabled={submitting || !imageFile}
          className="w-full py-3.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl font-bold flex items-center justify-center gap-2"
        >
          {submitting ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
          {submitting ? 'Uploading...' : 'Create Project'}
        </button>
      </form>
    </div>
  );
};

export default CreateProject;
