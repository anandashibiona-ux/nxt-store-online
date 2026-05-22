import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  // Main Entry Function: Locates the 'root' div in the HTML file and mounts the entire React application into it.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);