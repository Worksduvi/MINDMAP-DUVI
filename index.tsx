
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (container) {
  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("React Mounting Error:", error);
    container.innerHTML = `<div style="color: white; padding: 20px; font-family: sans-serif;">
      <h1>Error de Carga</h1>
      <p>Hubo un problema al iniciar la interfaz. Por favor, refresca la página.</p>
      <pre style="font-size: 10px; color: #666;">${error}</pre>
    </div>`;
  }
} else {
  console.error("Critical Failure: #root container missing from DOM.");
}
