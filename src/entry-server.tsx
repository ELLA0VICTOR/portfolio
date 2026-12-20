import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { NotFound } from './components/NotFound';

/** Used only at build time by scripts/prerender.mjs. */
export function renderHome() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export function renderNotFound() {
  return renderToString(<NotFound />);
}
