import { motion } from 'framer-motion';
import { Star, Copy, Info } from 'lucide-react';
import type { StatusCode } from '../types';

interface StatusCardProps {
  status: StatusCode;
  isFavorite: boolean;
  onToggleFavorite: (code: number) => void;
  onClick: (status: StatusCode) => void;
  onCopyCode: (code: number) => void;
  index: number;
}

const categoryGradients: Record<string, string> = {
  '1xx': 'from-blue-500/10 to-blue-600/5',
  '2xx': 'from-green-500/10 to-green-600/5',
  '3xx': 'from-amber-500/10 to-amber-600/5',
  '4xx': 'from-red-500/10 to-red-600/5',
  '5xx': 'from-purple-500/10 to-purple-600/5',
};

export default function StatusCard({
  status,
  isFavorite,
  onToggleFavorite,
  onClick,
  onCopyCode,
  index,
}: StatusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4, ease: 'easeOut' }}
      layout
      className="group relative rounded-2xl border border-white/[0.06] bg-gradient-to-br backdrop-blur-xl cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        background: `linear-gradient(135deg, ${status.bgColor}, transparent)`,
        borderColor: `${status.color}20`,
      }}
      onClick={() => onClick(status)}
      whileHover={{
        boxShadow: `0 8px 40px ${status.color}15, 0 0 80px ${status.color}08`,
      }}
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${categoryGradients[status.category]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Content */}
      <div className="relative p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span
              className="text-3xl font-bold font-mono tracking-tight"
              style={{ color: status.color }}
            >
              {status.code}
            </span>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-white/90 leading-tight">
                {status.name}
              </span>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full mt-1 w-fit"
                style={{
                  backgroundColor: `${status.color}20`,
                  color: status.color,
                }}
              >
                {status.category}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 mb-4 min-h-[2.5rem]">
          {status.shortDescription}
        </p>

        {/* Action buttons */}
        <div className="relative z-10 flex items-center gap-2">
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(status.code);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
            style={{
              backgroundColor: isFavorite ? `${status.color}20` : 'rgba(255,255,255,0.05)',
              color: isFavorite ? status.color : 'rgba(255,255,255,0.4)',
            }}
            whileHover={{ scale: 1.05 }}
          >
            <Star size={14} fill={isFavorite ? status.color : 'none'} />
            {isFavorite ? 'Saved' : 'Save'}
          </motion.button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onCopyCode(status.code);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white/40 bg-white/5 hover:bg-white/10 hover:text-white/70 transition-all duration-200"
          >
            <Copy size={14} />
            Copy
          </button>

          <button
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white/40 bg-white/5 hover:bg-white/10 hover:text-white/70 transition-all duration-200 ml-auto"
          >
            <Info size={14} />
            Details
          </button>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ backgroundColor: status.color }}
      />
    </motion.div>
  );
}
