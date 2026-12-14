import {
  createBrowserRouter,
  createMemoryRouter,
  Navigate,
  Outlet,
  useParams,
  type RouteObject,
} from 'react-router-dom';
import { SiteProvider } from '@/context/SiteContext';
import { SiteLayout } from '@/components/SiteLayout';
import { isLocale, type Locale } from '@/lib/locale';
import { BenchmarkPage } from '@/pages/BenchmarkPage';
import { ObservatoryLandingPage } from '@/pages/ObservatoryLandingPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { MethodPage } from '@/pages/MethodPage';

function LocaleShell() {
  const { lang } = useParams<{ lang: string }>();
  if (!lang || !isLocale(lang)) return <Navigate to="/en/" replace />;
  return (
    <SiteProvider locale={lang as Locale}>
      <Outlet />
    </SiteProvider>
  );
}

function CategoryRoute() {
  const { slug } = useParams<{ slug: string }>();
  return <CategoryPage key={slug} />;
}

export const appRoutes: RouteObject[] = [
  {
    path: '/:lang',
    element: <LocaleShell />,
    children: [
      {
        element: <SiteLayout />,
        children: [
          { index: true, element: <ObservatoryLandingPage /> },
          { path: 'benchmark', element: <BenchmarkPage /> },
          { path: 'method', element: <MethodPage /> },
          { path: 'categories/:slug', element: <CategoryRoute /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/en/" replace /> },
];

export function createAppBrowserRouter() {
  return createBrowserRouter(appRoutes);
}

export function createAppMemoryRouter(initialEntry: string) {
  const entry = initialEntry.endsWith('/') ? initialEntry : `${initialEntry}/`;
  return createMemoryRouter(appRoutes, { initialEntries: [entry] });
}