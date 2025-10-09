import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { HashRouter } from 'react-router-dom';

const el = document.getElementById('root');
createRoot(el).render(
  <HashRouter>
    <App />
  </HashRouter>
);
