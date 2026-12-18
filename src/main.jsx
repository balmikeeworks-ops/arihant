import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

if (!root.hasChildNodes()) {
  createRoot(root).render(app); // dev
} else {
  // The page is already fully rendered HTML (links, call, WhatsApp, FAQ all work without JS).
  // Hydrate on first interaction or when the browser is idle, keeping the main thread free on load.
  let done = false;
  const events = ['pointerdown', 'keydown', 'touchstart', 'focusin', 'scroll'];
  const hydrate = () => {
    if (done) return;
    done = true;
    events.forEach((e) => removeEventListener(e, hydrate, true));
    hydrateRoot(root, app);
  };
  events.forEach((e) => addEventListener(e, hydrate, { capture: true, passive: true, once: true }));
  // Never let the form do a native page-reload submit before React is attached.
  addEventListener('submit', (e) => { if (!done) { e.preventDefault(); hydrate(); } }, true);
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
  setTimeout(() => idle(hydrate, { timeout: 2000 }), 3500);
}
