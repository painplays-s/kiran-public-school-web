import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, RequireAuth } from './lib/auth';
import { AdminOptionsProvider } from './lib/options';
import { ToastProvider } from './components/ui';
import AdminLayout from './layout/AdminLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ResourceList from './pages/ResourceList';
import ResourceForm from './pages/ResourceForm';
import SingletonForm from './pages/SingletonForm';
import Enquiries from './pages/Enquiries';
import MediaLibrary from './pages/MediaLibrary';

export default function AdminApp() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    meta.setAttribute('data-admin-noindex', 'true');
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route
            element={
              <RequireAuth>
                <AdminOptionsProvider>
                  <AdminLayout />
                </AdminOptionsProvider>
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="settings/:key" element={<SingletonForm />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path=":resource/new" element={<ResourceForm />} />
            <Route path=":resource/:id" element={<ResourceForm />} />
            <Route path=":resource" element={<ResourceList />} />
          </Route>
          <Route path="*" element={<Navigate to="/admincms" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}
