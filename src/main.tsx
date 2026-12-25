import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { initSfx } from './lib/sfx';

initSfx();

createRoot(document.getElementById('root')!).render(<App />);
