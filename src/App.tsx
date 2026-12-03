import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import Home from './pages/Home';

const InternalPage = lazy(() => import('./pages/InternalPage'));
const AcomodacoesPage = lazy(() => import('./pages/AcomodacoesPage'));
const ExperienciasPage = lazy(() => import('./pages/ExperienciasPage'));
const ExperienciaDetalhePage = lazy(() => import('./pages/ExperienciaDetalhePage'));
const GastronomiaPage = lazy(() => import('./pages/GastronomiaPage'));
const DuvidasFrequentesPage = lazy(() => import('./pages/DuvidasFrequentesPage'));

function PageFallback() {
  return (
    <div className="min-h-[70vh] bg-paper flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border border-ochre/40 border-t-cocoa animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route
            path="o-resort"
            element={
              <Suspense fallback={<PageFallback />}>
                <InternalPage pageKey="o-resort" />
              </Suspense>
            }
          />
          <Route
            path="acomodacoes"
            element={
              <Suspense fallback={<PageFallback />}>
                <AcomodacoesPage />
              </Suspense>
            }
          />
          <Route
            path="experiencias"
            element={
              <Suspense fallback={<PageFallback />}>
                <ExperienciasPage />
              </Suspense>
            }
          />
          <Route
            path="experiencias/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <ExperienciaDetalhePage />
              </Suspense>
            }
          />
          <Route
            path="gastronomia"
            element={
              <Suspense fallback={<PageFallback />}>
                <GastronomiaPage />
              </Suspense>
            }
          />
          <Route
            path="duvidas-frequentes"
            element={
              <Suspense fallback={<PageFallback />}>
                <DuvidasFrequentesPage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
