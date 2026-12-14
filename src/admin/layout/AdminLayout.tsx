import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Images,
  Inbox,
  IndianRupee,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Sparkles,
  Tags,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useAuth } from '../lib/auth';
import { ADMIN_GROUPS } from '../resources';

const NAV_ICONS: Record<string, LucideIcon> = {
  '/admincms': LayoutDashboard,
  '/admincms/notices': Bell,
  '/admincms/gallery_items': Images,
  '/admincms/faculty_members': Users,
  '/admincms/hslc_toppers': Trophy,
  '/admincms/campus_pillars': Sparkles,
  '/admincms/home_stats': BarChart3,
  '/admincms/admission_steps': ListOrdered,
  '/admincms/fee_structure': IndianRupee,
  '/admincms/notice_categories': Tags,
  '/admincms/gallery_categories': Tags,
  '/admincms/settings/school': Settings,
  '/admincms/settings/principal': MessageSquare,
  '/admincms/seo_pages': GraduationCap,
  '/admincms/enquiries': Inbox,
  '/admincms/media': FolderOpen,
};

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
      {ADMIN_GROUPS.map((group) => (
        <div key={group.group}>
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1.5">
            {group.group}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = NAV_ICONS[item.to] || LayoutDashboard;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admincms'}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-900'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5 px-4 h-16 border-b border-slate-200 shrink-0">
      <div className="w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-extrabold text-sm">
        KPS
      </div>
      <div className="leading-tight">
        <p className="text-sm font-extrabold text-slate-900">Kiran Public School</p>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Admin Console</p>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let title = 'Admin';
    for (const group of ADMIN_GROUPS) {
      for (const item of group.items) {
        if (item.to === location.pathname) title = item.label;
      }
    }
    if (location.pathname.startsWith('/admincms/notices/new') || /\/notices\/\d+$/.test(location.pathname)) {
      title = 'Notice editor';
    } else if (location.pathname.startsWith('/admincms/resource/')) {
      title = 'Edit record';
    }
    document.title = `${title} · KPS Admin`;
  }, [location.pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/admincms/login', { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-white border-r border-slate-200 z-40">
        <Brand />
        <NavItems />
        <div className="border-t border-slate-200 p-3 space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            <ExternalLink className="w-4 h-4" />
            View website
          </a>
          <div className="flex items-center justify-between rounded-lg px-3 py-2">
            <span className="text-xs font-semibold text-slate-500 truncate">{user?.username}</span>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="text-slate-400 hover:text-rose-600"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative h-full w-72 max-w-[85vw] bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between pr-2">
              <Brand />
              <button
                type="button"
                className="p-2 text-slate-500"
                onClick={() => setMobileOpen(false)}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <NavItems onNavigate={() => setMobileOpen(false)} />
            <div className="border-t border-slate-200 p-3">
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 backdrop-blur px-4 sm:px-6">
          <button
            type="button"
            className="lg:hidden p-2 -ml-2 text-slate-600"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View site
          </a>
          <span className="hidden sm:inline text-xs font-semibold text-slate-500">{user?.username}</span>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1400px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
