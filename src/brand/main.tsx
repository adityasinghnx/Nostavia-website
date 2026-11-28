import React from 'react';
import ReactDOM from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '@fontsource-variable/urbanist';
import '@fontsource-variable/geist-mono';
import '../index.css';
import { BrandGuide } from './BrandGuide';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <MemoryRouter>
    <BrandGuide />
  </MemoryRouter>,
);
