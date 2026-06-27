import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StatItem {
  label: string;
  value: number;
  color: string;
  bgColor: string;
  prefix?: string;
}

function AnimatedCounter({ value, color, duration = 2 }: { value: number; color: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <span
      className="text-3xl font-bold font-mono"
      style={{ color, textShadow: `0 0 30px ${color}30` }}
    >
      {count.toLocaleString()}
    </span>
  );
}

export default function Stats({ total, success, clientError, serverError }: {
  total: number;
  success: number;
  clientError: number;
  serverError: number;
}) {
  const stats: StatItem[] = [
    { label: 'Total Codes', value: total, color: '#6366f1', bgColor: 'rgba(99,102,241,0.1)' },
    { label: 'Successful', value: success, color: '#22c55e', bgColor: 'rgba(34,197,94,0.1)' },
    { label: 'Client Errors', value: clientError, color: '#ef4444', bgColor: 'rgba(239,68,68,0.1)' },
    { label: 'Server Errors', value: serverError, color: '#a855f7', bgColor: 'rgba(168,85,247,0.1)' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="relative rounded-2xl p-4 border overflow-hidden group"
          style={{
            backgroundColor: stat.bgColor,
            borderColor: `${stat.color}15`,
          }}
        >
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(600px circle at 50% 50%, ${stat.color}08, transparent)`,
            }}
          />
          <div className="relative">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              {stat.label}
            </p>
            <AnimatedCounter value={stat.value} color={stat.color} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
