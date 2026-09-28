import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import { ShieldCheck, Sliders, LogOut, ArrowUpRight } from 'lucide-react';

export default function AdminBar() {
  const { isAuthenticated, logout, isCloudConnected } = useProjects();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) return null;
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0B132B]/95 border border-blue-500/40 backdrop-blur-xl px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-3 text-xs text-white">
      <div className="flex items-center gap-1.5 font-bold text-blue-400">
        <ShieldCheck className="w-4 h-4 text-blue-400" />
        <span>Admin Mode</span>
      </div>

      <span className="w-1 h-1 rounded-full bg-slate-600" />

      <Link
        to="/admin"
        className="px-3 py-1 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors flex items-center gap-1 shadow-sm"
      >
        <Sliders className="w-3 h-3" />
        <span>CMS Dashboard</span>
      </Link>

      <button
        onClick={() => {
          logout();
          navigate('/admin/login');
        }}
        className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-red-600/80 text-slate-300 hover:text-white transition-colors flex items-center gap-1"
        title="Sign Out"
      >
        <LogOut className="w-3 h-3" />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </div>
  );
}
