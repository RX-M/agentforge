import React from 'react';
import ReactDOM from 'react-dom/client';
import ReadOnlyApp from './ReadOnlyApp';
import './index.css';
import './styles/neo-pkd-design-system.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ReadOnlyApp />
  </React.StrictMode>,
);
