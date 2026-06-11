
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { fetchProjectById, updatePortfolioItem, uploadPortfolioImage } from '../../../lib/api';
import ImageUpload from '../ImageUpload';
import type { Category } from '../../../types/category';

interface EditProjectProps {
  projectId: string;
  categories: Category[];
  onBack: () => void;
  onSaved: () => void;
  onMessage: (type: 'success' | 'error', text: string) => void;
}

const EditProject: React.FC<EditProjectProps> = ({
  projectId,
  categories,
  onBack,
  onSaved,
  onMessage,
}) => {
  const [title, setTitle] = useState('');
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const project = await fetchProjectById(projectId);
        if (!cancelled) {
          setTitle(project.title);
          setExistingImageUrl(project.image);
          setImagePreview(project.image);
          setCategoryId(project.categoryId);
          setIsPublished(project.isPublished !== false);
        }
      } catch (err) {
        if (!cancelled) onMessage('error', err instanceof Error ? err.message : 'Failed to load project');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [projectId, onMessage]);

  function handleImageChange(file: File | null, preview: string | null) {
    setImageFile(file);
    if (file) {
      setImagePreview(preview);
    } else {
      setImagePreview(existingImageUrl || null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      let imageUrl = existingImageUrl;
      if (imageFile) {
        imageUrl = await uploadPortfolioImage(imageFile);
      }

      await updatePortfolioItem(projectId, {
        title,
        image_url: imageUrl,
        category_id: categoryId,
        is_published: isPublished,
      });
      onMessage('success', 'Project updated successfully!');
      onSaved();
    } catch (err) {
      onMessage('error', err instanceof Error ? err.message : 'Failed to update project');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-violet-500" size={36} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <h2 className="text-2xl font-bold mb-2">Edit Project</h2>
      <p className="text-gray-500 text-sm mb-8">Update project details or replace the image.</p>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/10 space-y-5">
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mt-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
          />
        </div>

        <ImageUpload
          file={imageFile}
          previewUrl={imagePreview}
          onChange={handleImageChange}
          label="Project Image (upload new to replace)"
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
          disabled={submitting}
          className="w-full py-3.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl font-bold flex items-center justify-center gap-2"
        >
          {submitting ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          {submitting ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default EditProject;
