import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { createAppBrowserRouter } from './router';
import './styles/global.css';

const rootEl = document.getElementById('root')!;
const router = createAppBrowserRouter();

createRoot(rootEl).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);