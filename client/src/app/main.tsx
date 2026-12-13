import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SpeakingPage } from '../pages/speaking';
import { speakingPath } from '../shared/config/routes';
import 'modern-normalize/modern-normalize.css';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path={speakingPath} element={<SpeakingPage />} />
        <Route path={`${speakingPath}/:id?/:partSlug`} element={<SpeakingPage />} />
        <Route path="*" element={<Navigate to={speakingPath} replace />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
);
