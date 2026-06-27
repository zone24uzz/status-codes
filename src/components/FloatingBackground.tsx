import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingCode {
  id: number;
  code: string;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  opacity: number;
}

const codeColors: Record<string, string> = {
  '100': '#3b82f6',
  '200': '#22c55e',
  '201': '#22c55e',
  '301': '#f59e0b',
  '302': '#f59e0b',
  '400': '#ef4444',
  '401': '#ef4444',
  '403': '#ef4444',
  '404': '#ef4444',
  '429': '#ef4444',
  '500': '#a855f7',
  '502': '#a855f7',
  '503': '#a855f7',
};

const codes = ['200', '404', '500', '403', '301', '201', '400', '503', '401', '100', '502', '429'];

function generateFloatingCodes(): FloatingCode[] {
  return codes.map((code, i) => ({
    id: i,
    code,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 60 + 40,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
    color: codeColors[code] || '#6366f1',
    opacity: Math.random() * 0.06 + 0.03,
  }));
}

export default function FloatingBackground() {
  const [items, setItems] = useState<FloatingCode[]>([]);

  useEffect(() => {
    setItems(generateFloatingCodes());
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute font-bold select-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
            color: item.color,
            opacity: item.opacity,
            fontFamily: '"JetBrains Mono", monospace',
            textShadow: `0 0 40px ${item.color}40`,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -30, 20, -10, 0],
            x: [0, 15, -10, 20, 0],
            rotate: [0, 5, -3, 8, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.code}
        </motion.div>
      ))}
    </div>
  );
}
