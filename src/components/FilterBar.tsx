import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import type { CategoryInfo } from '../types';

interface FilterBarProps {
  categories: CategoryInfo[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  sortAsc: boolean;
  onToggleSort: () => void;
}

export default function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  sortAsc,
  onToggleSort,
}: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {categories.map((cat) => (
        <motion.button
          key={cat.key}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onCategoryChange(cat.key)}
          className="relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border"
          style={{
            backgroundColor:
              activeCategory === cat.key ? `${cat.color}15` : 'rgba(255,255,255,0.03)',
            borderColor:
              activeCategory === cat.key ? `${cat.color}30` : 'rgba(255,255,255,0.06)',
            color: activeCategory === cat.key ? cat.color : 'rgba(255,255,255,0.5)',
          }}
        >
          {activeCategory === cat.key && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 rounded-xl"
              style={{
                backgroundColor: `${cat.color}10`,
                border: `1px solid ${cat.color}20`,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat.label}</span>
        </motion.button>
      ))}

      <div className="flex-1" />

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggleSort}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border border-white/[0.06]"
        style={{
          backgroundColor: 'rgba(255,255,255,0.03)',
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        <ArrowUpDown size={14} />
        {sortAsc ? 'ASC' : 'DESC'}
      </motion.button>
    </div>
  );
}
