import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import App from './App';
import './style.css';

// Contenedor principal
const root = document.getElementById('root');

if (!root) {
  throw new Error('No se encontró el contenedor de React.');
}

// Inicializar React con React Router
createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
