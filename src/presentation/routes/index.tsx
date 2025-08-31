import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../shared/components/Layout';
import { LoadingSpinner } from '../shared/components/LoadingSpinner/LoadingSpinner';
import { ROUTES } from './routeConfig';

// Lazy loading de páginas
const HomePage = React.lazy(() => import('../features/home/pages/HomePage').then(module => ({ default: module.HomePage })));
const PlaylistPage = React.lazy(() => import('../features/playlist/pages/PlaylistPage').then(module => ({ default: module.PlaylistPage })));
const CreatePlaylistPage = React.lazy(() => import('../features/playlist/pages/CreatePlaylistPage').then(module => ({ default: module.CreatePlaylistPage })));
const LibraryPage = React.lazy(() => import('../features/library/pages/LibraryPage').then(module => ({ default: module.LibraryPage })));
const FavoritesPage = React.lazy(() => import('../features/song/pages/FavoritesPage').then(module => ({ default: module.FavoritesPage })));
const SearchPage = React.lazy(() => import('../features/search/pages/SearchPage').then(module => ({ default: module.SearchPage })));

// Componente de fallback para lazy loading
const PageLoader: React.FC = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    backgroundColor: 'var(--background-color)'
  }}>
    <LoadingSpinner />
  </div>
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Rutas públicas */}
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.PLAYLIST} element={<PlaylistPage />} />
            <Route path={ROUTES.CREATE_PLAYLIST} element={<CreatePlaylistPage />} />
            <Route path={ROUTES.LIBRARY} element={<LibraryPage />} />
            <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
            <Route path={ROUTES.SEARCH} element={<SearchPage />} />
            
            {/* Ruta por defecto - redirige a home */}
            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
};
