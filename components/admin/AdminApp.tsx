
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import { getAdminToken, clearAdminToken } from '../../lib/auth';
import { verifyAdminToken } from '../../lib/api';

const AdminApp: React.FC = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const token = getAdminToken();
      if (!token) {
        setChecking(false);
        return;
      }

      const valid = await verifyAdminToken(token);
      if (!valid) clearAdminToken();
      setAuthenticated(valid);
      setChecking(false);
    }

    checkSession();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <Loader2 className="animate-spin text-violet-500" size={40} />
      </div>
    );
  }

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={() => setAuthenticated(false)} />;
};

export default AdminApp;
