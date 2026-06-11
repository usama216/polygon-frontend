
import React, { useState } from 'react';
import { Check, Loader2, Pencil, Trash2, X } from 'lucide-react';
import { createCategory, deleteCategory, updateCategory } from '../../../lib/api';
import type { Category } from '../../../types/category';

interface CategoriesProps {
  categories: Category[];
  onRefresh: () => void;
  onMessage: (type: 'success' | 'error', text: string) => void;
}

const Categories: React.FC<CategoriesProps> = ({ categories, onRefresh, onMessage }) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setSubmitting(true);
    try {
      const created = await createCategory(newCategoryName.trim());
      setNewCategoryName('');
      onMessage('success', `Category "${created.name}" added.`);
      onRefresh();
    } catch (err) {
      onMessage('error', err instanceof Error ? err.message : 'Failed to add category');
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(cat: Category) {
    setEditingId(cat.id);
    setEditName(cat.name);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditName('');
  }

  async function handleSave(id: string) {
    if (!editName.trim()) {
      onMessage('error', 'Category name cannot be empty.');
      return;
    }

    setSavingId(id);
    try {
      await updateCategory(id, { name: editName.trim() });
      onMessage('success', 'Category updated.');
      cancelEdit();
      onRefresh();
    } catch (err) {
      onMessage('error', err instanceof Error ? err.message : 'Failed to update category');
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete category "${name}"?`)) return;
    try {
      await deleteCategory(id);
      onMessage('success', `Category "${name}" deleted.`);
      if (editingId === id) cancelEdit();
      onRefresh();
    } catch (err) {
      onMessage('error', err instanceof Error ? err.message : 'Cannot delete — category may have projects');
    }
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-2">Categories</h2>
      <p className="text-gray-500 text-sm mb-8">Used in project upload and website filters.</p>

      <form onSubmit={handleAdd} className="glass rounded-2xl p-8 mb-8 border border-white/10">
        <h3 className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-4">Add Category</h3>
        <div className="flex gap-3">
          <input
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl font-bold text-sm"
          >
            {submitting ? <Loader2 className="animate-spin" size={18} /> : 'Add'}
          </button>
        </div>
      </form>

      <div className="glass rounded-2xl p-8 border border-white/10 space-y-3">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
          All Categories ({categories.length})
        </h3>

        {categories.length === 0 ? (
          <p className="text-gray-500 text-sm py-4">No categories yet.</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="p-4 bg-white/5 rounded-xl border border-white/5">
              {editingId === cat.id ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Name</label>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-violet-500"
                      autoFocus
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => handleSave(cat.id)}
                      disabled={savingId === cat.id}
                      className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-lg text-sm font-bold"
                    >
                      {savingId === cat.id ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <span className="font-bold">{cat.name}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => startEdit(cat)}
                      title="Edit category"
                      className="p-2 text-violet-400 hover:bg-violet-500/10 rounded-lg transition-colors"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id, cat.name)}
                      title="Delete category"
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Categories;
