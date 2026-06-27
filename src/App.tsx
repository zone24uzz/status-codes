import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { statusCodes, categories } from './data/statusCodes';
import type { StatusCode } from './types';
import FloatingBackground from './components/FloatingBackground';
import Stats from './components/Stats';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import StatusCard from './components/StatusCard';
import StatusModal from './components/StatusModal';
import { ToastProvider, useToast } from './components/Toast';

const SKELETON_COUNT = 6;

function SkeletonCard({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl border border-white/[0.06] p-5"
      style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-16 h-10 rounded-lg bg-white/5 animate-pulse" />
        <div className="flex flex-col gap-2">
          <div className="w-20 h-4 rounded bg-white/5 animate-pulse" />
          <div className="w-12 h-4 rounded-full bg-white/5 animate-pulse" />
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="w-full h-3 rounded bg-white/5 animate-pulse" />
        <div className="w-3/4 h-3 rounded bg-white/5 animate-pulse" />
      </div>
      <div className="flex gap-2">
        <div className="w-16 h-7 rounded-lg bg-white/5 animate-pulse" />
        <div className="w-16 h-7 rounded-lg bg-white/5 animate-pulse" />
      </div>
    </motion.div>
  );
}

function EmptyState({ searchTerm }: { searchTerm: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="text-6xl mb-4 opacity-30">🔍</div>
      <h3 className="text-lg font-semibold text-white/60 mb-2">No results found</h3>
      <p className="text-sm text-gray-500 max-w-md">
        No HTTP status codes match "{searchTerm}". Try searching by code number, name, or description.
      </p>
    </motion.div>
  );
}

function AppContent() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<StatusCode | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredStatuses = useMemo(() => {
    let result = activeCategory === 'all'
      ? [...statusCodes]
      : statusCodes.filter((s) => s.category === activeCategory);

    if (search) {
      const query = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.code.toString().includes(query) ||
          s.name.toLowerCase().includes(query) ||
          s.shortDescription.toLowerCase().includes(query) ||
          s.detailedDescription.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => (sortAsc ? a.code - b.code : b.code - a.code));
    return result;
  }, [activeCategory, search, sortAsc]);

  const stats = useMemo(() => ({
    total: statusCodes.length,
    success: statusCodes.filter((s) => s.category === '2xx').length,
    clientError: statusCodes.filter((s) => s.category === '4xx').length,
    serverError: statusCodes.filter((s) => s.category === '5xx').length,
  }), []);

  const handleToggleFavorite = (code: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
        showToast(`Removed ${code} from favorites`, 'info');
      } else {
        next.add(code);
        showToast(`Added ${code} to favorites`, 'success');
      }
      return next;
    });
  };

  const handleCopyCode = (code: number) => {
    navigator.clipboard.writeText(code.toString());
    showToast(`Copied status code ${code} to clipboard!`, 'success');
  };

  return (
    <div className="relative min-h-screen">
      <FloatingBackground />

      {/* Header */}
      <header className="relative z-10 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
              style={{
                background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15))',
                border: '1px solid rgba(99,102,241,0.2)',
              }}
            >
              <Globe size={32} className="text-indigo-400" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3 tracking-tight">
              HTTP Status{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Explorer
              </span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              An interactive encyclopedia of HTTP status codes — search, explore, and understand every response your API can return.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Stats {...stats} />
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-4"
          >
            <SearchBar value={search} onChange={setSearch} />
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <FilterBar
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              sortAsc={sortAsc}
              onToggleSort={() => setSortAsc((prev) => !prev)}
            />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Favorites section */}
          {favorites.size > 0 && activeCategory === 'all' && !search && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <h2 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3">
                Favorites ({favorites.size})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {statusCodes
                  .filter((s) => favorites.has(s.code))
                  .sort((a, b) => a.code - b.code)
                  .map((status, i) => (
                    <StatusCard
                      key={status.code}
                      status={status}
                      isFavorite={true}
                      onToggleFavorite={handleToggleFavorite}
                      onClick={setSelectedStatus}
                      onCopyCode={handleCopyCode}
                      index={i}
                    />
                  ))}
              </div>
              <div className="mt-6 border-t border-white/[0.04]" />
              <h2 className="text-sm font-semibold text-white/40 uppercase tracking-wider mt-6 mb-3">
                All Status Codes
              </h2>
            </motion.div>
          )}

          {/* Status cards grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <SkeletonCard key={i} index={i} />
              ))}
            </div>
          ) : filteredStatuses.length === 0 ? (
            <EmptyState searchTerm={search} />
          ) : (
            <>
              <div className="text-xs text-gray-500 mb-3 font-medium">
                Showing {filteredStatuses.length} of {statusCodes.length} status codes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredStatuses.map((status, i) => (
                  <StatusCard
                    key={status.code}
                    status={status}
                    isFavorite={favorites.has(status.code)}
                    onToggleFavorite={handleToggleFavorite}
                    onClick={setSelectedStatus}
                    onCopyCode={handleCopyCode}
                    index={i}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Modal */}
      <StatusModal
        status={selectedStatus}
        onClose={() => setSelectedStatus(null)}
        onCopyCode={handleCopyCode}
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.04] py-6 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-gray-600">
            HTTP Status Explorer — Built with React, TypeScript, Tailwind CSS, and Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

export default App;
