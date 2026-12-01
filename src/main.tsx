import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './styles.css';
import { App } from './App';
import { normalizeAuniPath } from './paths';
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={normalizeAuniPath(window.location.pathname)} />
  </StrictMode>
);
if (root.querySelector('header')) hydrateRoot(root, app);
else createRoot(root).render(app);
