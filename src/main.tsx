import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/reset.css';
import './styles/variables.css';
import './styles/typography.css';
import './styles/global.css';
import './styles/scrollbar.css';
import './styles/utilities.css';
import { App } from './App';

const googleFontsLink = document.getElementById('foster-google-fonts');
if (googleFontsLink instanceof HTMLLinkElement) {
  googleFontsLink.media = 'all';
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root container #root was not found in the document.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
