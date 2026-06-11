
import React, { useState, useEffect, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import AdminSidebar, { type AdminPage } from './AdminSidebar';
import AllProjects from './views/AllProjects';
import CreateProject from './views/CreateProject';
import ViewProject from './views/ViewProject';
import EditProject from './views/EditProject';
import Categories from './views/Categories';
import { fetchCategories, fetchAllProjectsAdmin, deletePortfolioItem } from '../../lib/api';
import { clearAdminToken } from '../../lib/auth';
import type { Category } from '../../types/category';
import type { PortfolioItem } from '../../types/portfolio';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [page, setPage] = useState<AdminPage>('all-projects');
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editReturnTo, setEditReturnTo] = useState<AdminPage>('all-projects');
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showMessage = useCallback((type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [cats, portfolio] = await Promise.all([fetchCategories(), fetchAllProjectsAdmin()]);
      setCategories(cats.categories);
      setItems(portfolio.items);
    } catch {
      showMessage('error', 'Could not load data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleLogout() {
    clearAdminToken();
    onLogout();
  }

  function navigate(next: AdminPage) {
    setPage(next);
    if (next === 'all-projects' || next === 'create-project') {
      setSelectedId(null);
    }
    if (next === 'categories') setProjectsOpen(false);
    else setProjectsOpen(true);
  }

  async function handleDeleteProject(id: string) {
    if (!confirm('Delete this project?')) return;
    try {
      await deletePortfolioItem(id);
      showMessage('success', 'Project deleted.');
      if (selectedId === id) {
        setSelectedId(null);
        setPage('all-projects');
      }
      await loadData();
    } catch (err) {
      showMessage('error', err instanceof Error ? err.message : 'Delete failed');
    }
  }

  function renderContent() {
    if (loading && page !== 'view-project' && page !== 'edit-project') {
      return (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-violet-500" size={36} />
        </div>
      );
    }

    switch (page) {
      case 'all-projects':
        return (
          <AllProjects
            items={items}
            onView={(id) => { setSelectedId(id); setPage('view-project'); }}
            onEdit={(id) => { setSelectedId(id); setEditReturnTo('all-projects'); setPage('edit-project'); }}
            onDelete={handleDeleteProject}
          />
        );
      case 'create-project':
        return (
          <CreateProject
            categories={categories}
            onSuccess={loadData}
            onMessage={showMessage}
          />
        );
      case 'view-project':
        return selectedId ? (
          <ViewProject
            projectId={selectedId}
            onBack={() => navigate('all-projects')}
            onEdit={(id) => { setSelectedId(id); setEditReturnTo('view-project'); setPage('edit-project'); }}
          />
        ) : null;
      case 'edit-project':
        return selectedId ? (
          <EditProject
            projectId={selectedId}
            categories={categories}
            onBack={() => navigate(editReturnTo)}
            onSaved={() => { loadData(); navigate('view-project'); }}
            onMessage={showMessage}
          />
        ) : null;
      case 'categories':
        return (
          <Categories
            categories={categories}
            onRefresh={loadData}
            onMessage={showMessage}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <AdminSidebar
        page={page}
        projectsOpen={projectsOpen}
        onToggleProjects={() => setProjectsOpen((o) => !o)}
        onNavigate={navigate}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {/* Mobile nav */}
        <div className="md:hidden flex flex-wrap gap-2 mb-6">
          <button onClick={() => navigate('all-projects')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${page === 'all-projects' ? 'bg-violet-600' : 'bg-white/5'}`}>All</button>
          <button onClick={() => navigate('create-project')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${page === 'create-project' ? 'bg-violet-600' : 'bg-white/5'}`}>Create</button>
          <button onClick={() => navigate('categories')} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${page === 'categories' ? 'bg-violet-600' : 'bg-white/5'}`}>Categories</button>
          <button onClick={handleLogout} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-500/20 text-red-400 ml-auto">Logout</button>
        </div>

        {message && (
          <div
            className={`mb-6 p-4 rounded-xl text-sm font-medium ${
              message.type === 'success'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}
          >
            {message.text}
          </div>
        )}

        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;
