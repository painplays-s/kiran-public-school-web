export const VALID_ROUTES = ['/', '/about', '/academics', '/admissions', '/notices', '/gallery', '/contact'];

type RouteListener = (route: string) => void;

export const normalizePath = (path: string): string => {
  if (!path || path === '/') return '/';
  const trimmed = path.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
};

export const getInitialRoute = (): string => normalizePath(window.location.pathname);

export const isValidRoute = (path: string): boolean => VALID_ROUTES.includes(path);

export const navigate = (path: string) => {
  const next = normalizePath(path);
  if (window.location.pathname !== next) {
    window.history.pushState({}, '', next);
  }
  window.dispatchEvent(new CustomEvent<string>('kps:routechange', { detail: next }));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export const subscribeToRouteChanges = (listener: RouteListener) => {
  const handlePopState = () => {
    listener(getInitialRoute());
    window.scrollTo({ top: 0 });
  };
  const handleRouteChange = (event: Event) => {
    listener((event as CustomEvent<string>).detail);
  };

  window.addEventListener('popstate', handlePopState);
  window.addEventListener('kps:routechange', handleRouteChange);

  return () => {
    window.removeEventListener('popstate', handlePopState);
    window.removeEventListener('kps:routechange', handleRouteChange);
  };
};
