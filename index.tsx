
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  console.error("Critical Render Error:", error);
  rootElement.innerHTML = `
    <div style="padding: 40px; text-align: center; font-family: sans-serif;">
      <h1 style="color: #991b1b;">Application Error</h1>
      <p style="color: #4b5563;">The archive could not be initialized. This is often due to missing Environment Variables.</p>
      <pre style="background: #f3f4f6; padding: 20px; border-radius: 8px; display: inline-block; text-align: left; margin-top: 20px;">${error}</pre>
    </div>
  `;
}
