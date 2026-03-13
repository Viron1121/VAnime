import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy-load pages for code splitting
const HomePage        = lazy(() => import('./pages/HomePage'));
const AnimeDetailPage = lazy(() => import('./pages/AnimeDetailPage'));
const WatchPage       = lazy(() => import('./pages/WatchPage'));
const SearchPage      = lazy(() => import('./pages/SearchPage'));
const WatchlistPage   = lazy(() => import('./pages/WatchlistPage'));

/**
 * App — root component with routing and layout.
 * Navbar is always visible; Footer only on non-watch pages.
 */
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-dark-900">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 border-4 border-vanime-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-gray-500 text-sm animate-pulse">Loading…</span>
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/"           element={<HomePage />}        />
              <Route path="/anime/:id"  element={<AnimeDetailPage />} />
              <Route path="/watch/:id"  element={<WatchPage />}       />
              <Route path="/search"     element={<SearchPage />}      />
              <Route path="/watchlist"  element={<WatchlistPage />}   />
              {/* Redirect /trending and /genres to search with pre-set params */}
              <Route path="/trending"   element={<SearchPage />}      />
              <Route path="/genres"     element={<SearchPage />}      />
              <Route path="/schedule"   element={<SearchPage />}      />
              {/* 404 */}
              <Route path="*" element={
                <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center bg-dark-900">
                  <h1 className="text-7xl font-black gradient-text">404</h1>
                  <p className="text-gray-400 text-xl">This page doesn't exist</p>
                  <a href="/" className="btn-primary mt-4">Go Home</a>
                </div>
              } />
            </Routes>
          </Suspense>
        </main>

        {/* Footer shown everywhere except /watch routes */}
        <Routes>
          <Route path="/watch/*" element={null} />
          <Route path="*" element={<Footer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
