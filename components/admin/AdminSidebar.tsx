
import React from 'react';
import { ChevronDown, FolderOpen, Home, LayoutGrid, LogOut, List, Plus } from 'lucide-react';

export type AdminPage =
  | 'all-projects'
  | 'create-project'
  | 'view-project'
  | 'edit-project'
  | 'categories';

interface AdminSidebarProps {
  page: AdminPage;
  projectsOpen: boolean;
  onToggleProjects: () => void;
  onNavigate: (page: AdminPage) => void;
  onLogout: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({
  page,
  projectsOpen,
  onToggleProjects,
  onNavigate,
  onLogout,
}) => {
  const isProjectsSection =
    page === 'all-projects' || page === 'create-project' || page === 'view-project' || page === 'edit-project';

  return (
    <aside className="w-64 border-r border-white/10 p-6 flex flex-col hidden md:flex shrink-0">
      <h1 className="text-lg font-black mb-1">
        POLYGON<span className="text-violet-500">PARADISE</span>
      </h1>
      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-8">Admin Panel</p>

      <nav className="space-y-1 flex-1">
        {/* Projects section */}
        <button
          onClick={onToggleProjects}
          className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
            isProjectsSection ? 'bg-violet-600/20 text-violet-300' : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-3">
            <LayoutGrid size={18} />
            Projects
          </span>
          <ChevronDown
            size={16}
            className={`transition-transform ${projectsOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {projectsOpen && (
          <div className="ml-4 pl-4 border-l border-white/10 space-y-1 mb-2">
            <button
              onClick={() => onNavigate('all-projects')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                page === 'all-projects' || page === 'view-project' || page === 'edit-project'
                  ? 'bg-violet-600 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <List size={16} />
              All Projects
            </button>
            <button
              onClick={() => onNavigate('create-project')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                page === 'create-project'
                  ? 'bg-violet-600 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Plus size={16} />
              Create Project
            </button>
          </div>
        )}

        <button
          onClick={() => onNavigate('categories')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
            page === 'categories' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          <FolderOpen size={18} />
          Categories
        </button>
      </nav>

      <div className="space-y-2 pt-6 border-t border-white/10">
        <a
          href="/"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white transition-all"
        >
          <Home size={18} />
          View Site
        </a>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
