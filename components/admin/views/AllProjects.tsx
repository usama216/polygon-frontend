
import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import type { PortfolioItem } from '../../../types/portfolio';

interface AllProjectsProps {
  items: PortfolioItem[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const AllProjects: React.FC<AllProjectsProps> = ({ items, onView, onEdit, onDelete }) => {
  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-bold mb-2">All Projects</h2>
      <p className="text-gray-500 text-sm mb-8">{items.length} project{items.length !== 1 ? 's' : ''} in portfolio</p>

      {items.length === 0 ? (
        <div className="glass rounded-2xl p-12 border border-white/10 text-center">
          <p className="text-gray-400">No projects yet. Create your first project.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 glass rounded-xl border border-white/10 hover:border-violet-500/30 transition-all"
            >
              <img src={item.image} alt={item.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{item.title}</p>
                <p className="text-violet-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">
                  {item.category}
                </p>
                {item.isPublished === false && (
                  <p className="text-amber-500 text-xs mt-1">Unpublished</p>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => onView(item.id)}
                  title="View project"
                  className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => onEdit(item.id)}
                  title="Edit project"
                  className="p-2.5 text-violet-400 hover:text-violet-300 hover:bg-violet-500/10 rounded-lg transition-all"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  title="Delete project"
                  className="p-2.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllProjects;
