import { Search, X, Command } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative group">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
      <div
        className="relative flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-300"
        style={{
          backgroundColor: 'rgba(255,255,255,0.03)',
          borderColor: value ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.06)',
        }}
      >
        <Search size={18} className="text-gray-500 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search by code, name, or description..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none font-medium"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-all"
          >
            <X size={16} />
          </button>
        )}
        <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 border border-white/[0.06]">
          <Command size={12} className="text-gray-500" />
          <span className="text-xs text-gray-500">K</span>
        </div>
      </div>
    </div>
  );
}
