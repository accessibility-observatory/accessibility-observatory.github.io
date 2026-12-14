import { renderToString } from 'react-dom/server';
import { RouterProvider } from 'react-router-dom';
import { createAppMemoryRouter } from './router';
import { renderHead } from './lib/head';
import { parseRoute } from './lib/parseRoute';
import { HTML_LANG } from './lib/locale';
import { prerenderRoutes as routes } from './lib/routes';

export { prerenderRoutes } from './lib/routes';

export function render(route: string) {
  const parsed = parseRoute(route);
  if (!parsed) throw new Error(`Invalid route: ${route}`);
  const router = createAppMemoryRouter(parsed.pathname);
  const html = renderToString(<RouterProvider router={router} />);
  return {
    html,
    lang: HTML_LANG[parsed.locale],
    head: renderHead(parsed.locale, parsed.pathname),
  };
}

export function prerenderRoutesList() {
  return routes();
}