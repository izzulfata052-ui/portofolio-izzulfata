import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/archivo/600.css';
import '@fontsource/archivo/700.css';
import '@fontsource/archivo/800.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';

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
