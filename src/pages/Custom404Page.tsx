import { AlertTriangle, Home } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import RouteLink from '../components/RouteLink';
import { useSiteData } from '../context/SiteDataContext';

export default function Custom404Page() {
  const location = useLocation();
  const { data } = useSiteData();

  return (
    <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-lg p-8 sm:p-12 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 mx-auto">
          <AlertTriangle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-slate-900 text-amber-400 font-mono text-xs font-bold">
            Page Unavailable
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            404 | Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
            The page <code className="px-1.5 py-0.5 rounded bg-slate-100 text-blue-900 font-mono text-xs">{location.pathname}</code> may have been moved, archived, or typed incorrectly.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <RouteLink
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-sm font-bold shadow-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </RouteLink>
          <RouteLink
            to="/admissions"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Admissions {data.schoolInfo.academicYear}
          </RouteLink>
          <RouteLink
            to="/notices"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900"
          >
            Latest Notices
          </RouteLink>
        </div>
      </div>
    </div>
  );
}
