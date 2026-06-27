import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, ArrowRight, Terminal, Network, BookOpen } from 'lucide-react';
import { useState } from 'react';
import type { StatusCode } from '../types';

interface StatusModalProps {
  status: StatusCode | null;
  onClose: () => void;
  onCopyCode: (code: number) => void;
}

const sections = [
  { key: 'info', label: 'Overview', icon: BookOpen },
  { key: 'example', label: 'Real World', icon: Network },
  { key: 'request', label: 'Request/Response', icon: Terminal },
] as const;

export default function StatusModal({ status, onClose, onCopyCode }: StatusModalProps) {
  const [activeSection, setActiveSection] = useState<string>('info');
  const [copied, setCopied] = useState(false);

  if (!status) return null;

  const handleCopyCode = () => {
    onCopyCode(status.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyExample = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopyCode(status.code);
  };

  const codeLines = status.code.toString().split('');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-3xl border border-white/[0.08] shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(18,20,30,0.98), rgba(12,14,20,0.98))',
            boxShadow: `0 32px 80px ${status.color}20, 0 0 0 1px ${status.color}15`,
          }}
        >
          {/* Header */}
          <div className="relative p-6 pb-4 border-b border-white/[0.06]">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                {/* Animated code digits */}
                <div className="flex gap-1">
                  {codeLines.map((digit, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                      className="text-5xl font-bold font-mono"
                      style={{ color: status.color, textShadow: `0 0 40px ${status.color}40` }}
                    >
                      {digit}
                    </motion.span>
                  ))}
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-semibold text-white">{status.name}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full"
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

              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all"
                  style={{
                    backgroundColor: copied ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)',
                    color: copied ? '#22c55e' : 'rgba(255,255,255,0.6)',
                    border: `1px solid ${copied ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : `Copy ${status.code}`}
                </motion.button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Section tabs */}
            <div className="flex gap-1 mt-4">
              {sections.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveSection(key)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                  style={{
                    backgroundColor: activeSection === key ? `${status.color}15` : 'transparent',
                    color: activeSection === key ? status.color : 'rgba(255,255,255,0.4)',
                  }}
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[55vh] p-6 scroll-smooth">
            <AnimatePresence mode="wait">
              {activeSection === 'info' && (
                <motion.div
                  key="info"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-2">
                      Description
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {status.detailedDescription}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl p-4 border"
                    style={{
                      backgroundColor: `${status.color}08`,
                      borderColor: `${status.color}15`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: status.color }}
                      >
                        {status.category}
                      </span>
                      <span className="text-xs text-gray-500">—</span>
                      <span className="text-xs text-gray-400">
                        {status.category === '1xx' && 'Informational responses'}
                        {status.category === '2xx' && 'Successful responses'}
                        {status.category === '3xx' && 'Redirection messages'}
                        {status.category === '4xx' && 'Client error responses'}
                        {status.category === '5xx' && 'Server error responses'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <ArrowRight size={12} />
                      HTTP Status Code {status.code} — {status.name}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'example' && (
                <motion.div
                  key="example"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">
                    Real World Example
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {status.realWorldExample}
                  </p>
                </motion.div>
              )}

              {activeSection === 'request' && (
                <motion.div
                  key="request"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider">
                        Request
                      </h4>
                      <button
                        onClick={() => handleCopyExample(status.requestExample)}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all"
                      >
                        <Copy size={12} />
                        Copy
                      </button>
                    </div>
                    <pre
                      className="text-xs leading-relaxed p-4 rounded-xl overflow-x-auto font-mono"
                      style={{
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        color: '#94a3b8',
                      }}
                    >
                      {status.requestExample}
                    </pre>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider">
                        Response
                      </h4>
                      <button
                        onClick={() => handleCopyExample(status.responseExample)}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all"
                      >
                        <Copy size={12} />
                        Copy
                      </button>
                    </div>
                    <pre
                      className="text-xs leading-relaxed p-4 rounded-xl overflow-x-auto font-mono"
                      style={{
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        color: '#94a3b8',
                      }}
                    >
                      {status.responseExample}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
