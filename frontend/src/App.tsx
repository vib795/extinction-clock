import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import SpeciesDetailPage from './pages/SpeciesDetailPage';
import LogSightingPage from './pages/LogSightingPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const Header: React.FC = () => (
  <header className="bg-white shadow-sm border-b sticky top-0 z-50">
    <nav className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-gray-900">
          🦎 Extinction Clock
        </Link>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-600 hover:text-gray-900 font-medium">
            Home
          </Link>
          <Link to="/explore" className="text-gray-600 hover:text-gray-900 font-medium">
            Explore
          </Link>
          <Link to="/log-sighting" className="text-gray-600 hover:text-gray-900 font-medium">
            Log Sighting
          </Link>
        </div>
      </div>
    </nav>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-white py-8 mt-auto">
    <div className="container mx-auto px-4 text-center">
      <p className="text-sm opacity-75">
        Extinction Clock - Making Extinction Tangible
      </p>
      <p className="text-xs mt-2 opacity-60">
        The clock is ticking. Every sighting matters.
      </p>
    </div>
  </footer>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/species/:id" element={<SpeciesDetailPage />} />
              <Route path="/log-sighting" element={<LogSightingPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
