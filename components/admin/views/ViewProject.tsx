
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Loader2, Pencil } from 'lucide-react';
import { fetchProjectById } from '../../../lib/api';
import type { PortfolioItem } from '../../../types/portfolio';

interface ViewProjectProps {
  projectId: string;
  onBack: () => void;
  onEdit: (id: string) => void;
}

const ViewProject: React.FC<ViewProjectProps> = ({ projectId, onBack, onEdit }) => {
  const [project, setProject] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchProjectById(projectId);
        if (!cancelled) setProject(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load project');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [projectId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-violet-500" size={36} />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-2xl">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm">
          <ArrowLeft size={16} /> Back to All Projects
        </button>
        <div className="glass rounded-2xl p-8 border border-red-500/20 text-red-400">{error || 'Project not found'}</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm transition-colors">
        <ArrowLeft size={16} /> Back to All Projects
      </button>

      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold">{project.title}</h2>
          <p className="text-violet-400 text-xs font-bold uppercase tracking-widest mt-1">{project.category}</p>
        </div>
        <button
          onClick={() => onEdit(project.id)}
          className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 rounded-xl text-sm font-bold shrink-0"
        >
          <Pencil size={16} />
          Edit
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-white/10 mb-6">
        <img src={project.image} alt={project.title} className="w-full max-h-[420px] object-cover" />
      </div>

      <div className="glass rounded-2xl p-8 border border-white/10 grid sm:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Status</p>
          <p className={`font-bold ${project.isPublished !== false ? 'text-emerald-400' : 'text-amber-400'}`}>
            {project.isPublished !== false ? 'Published' : 'Unpublished'}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Image URL</p>
          <p className="text-gray-400 text-sm break-all">{project.image}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Project ID</p>
          <p className="text-gray-600 text-xs font-mono">{project.id}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewProject;
