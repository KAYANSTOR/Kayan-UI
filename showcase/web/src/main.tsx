import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../../tokens/generated/kayan.css';
import '../../../packages/web/src/styles.css';
import '../../../packages/fluid-motion/theme.css';
import './app.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
