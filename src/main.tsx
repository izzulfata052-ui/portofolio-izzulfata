import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/bricolage-grotesque/500.css';
import '@fontsource/bricolage-grotesque/600.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';

import 'lenis/dist/lenis.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/boards.css';
import './styles/print.css';

import { App } from './App';
import { PortfolioErrorBoundary } from './components/PortfolioErrorBoundary';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortfolioErrorBoundary>
      <App />
    </PortfolioErrorBoundary>
  </StrictMode>
);
