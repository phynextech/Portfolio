// src/App.jsx
import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import BrandPage from './pages/BrandPage';

const AboutMePage = lazy(() => import('./pages/AboutMePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="container section-pad" style={{ minHeight: '60vh' }} aria-busy="true">
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Loading...</p>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<BrandPage />} />
          <Route path="/about-me" element={<AboutMePage />} />
          <Route path="/about-me/*" element={<AboutMePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
