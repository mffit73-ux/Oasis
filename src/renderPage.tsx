import { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

export function renderPage(Page: ComponentType) {
  createRoot(document.getElementById('root')!).render(<Page />);
}
