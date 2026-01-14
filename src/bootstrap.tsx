import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './routes';

interface MountOptions {
  appRootEl: string;
  initialPath?: string;
  onNavigate?: (path: string) => void;
  defaultHistoryMode?: 'browser' | 'memory';
}

const mount = ({ 
  appRootEl, 
  initialPath, 
  onNavigate, 
  defaultHistoryMode = 'memory' 
}: MountOptions) => {
  const rootEl = document.querySelector(appRootEl);
  if (!rootEl) return;

  console.log("appRootEl", appRootEl)

  // Se estivermos em modo isolado, usamos BrowserHistory
  // Se estivermos dentro do Host, usamos MemoryHistory
  const router = defaultHistoryMode === 'browser' 
    ? createBrowserRouter(routes)
    : createMemoryRouter(routes, {
        initialEntries: [initialPath || '/'],
      });

  if (onNavigate) {
    router.subscribe((state) => {
      onNavigate(state.location.pathname);
    });
  }

  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );

  return {
    onHostNavigate(nextPathname: string) {
      const { pathname } = router.state.location;
      if (pathname !== nextPathname) {
        router.navigate(nextPathname);
      }
    },
    unmount() {
      root.unmount();
    },
  };
};

// Lógica Standalone (Desenvolvimento isolado do Remote)
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.querySelector('#auth-remote-root');
  if (devRoot) {
    // Quando rodamos o Remote sozinho, usamos o browserHistory diretamente
    mount({ appRootEl: '#auth-remote-root', defaultHistoryMode: 'browser' });
  }
}

export { mount };