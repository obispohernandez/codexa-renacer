
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CodexaProvider } from './context/CodexaContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CodexaProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CodexaProvider>
  </React.StrictMode>
);