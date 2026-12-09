import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface ToastMessage {
  id: string;
  tone: 'success' | 'error' | 'info';
  text: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const toneClasses =
            toast.tone === 'success'
              ? 'border-[#C9DDBB] bg-[#FFFCF7]/95 text-[#342B28]'
              : toast.tone === 'error'
                ? 'border-[#FFBFA3] bg-[#FFFCF7]/95 text-[#342B28]'
                : 'border-[#B9DDF2] bg-[#FFFCF7]/95 text-[#342B28]';

          const Icon =
            toast.tone === 'success'
              ? CheckCircle2
              : toast.tone === 'error'
                ? AlertCircle
                : Info;

          const iconColor =
            toast.tone === 'success'
              ? 'text-[#3C6E47]'
              : toast.tone === 'error'
                ? 'text-[#A83E2B]'
                : 'text-[#2D6484]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-auto backdrop-blur-md flex items-start gap-3 p-3.5 rounded-2xl border shadow-[0_10px_28px_rgba(52,43,40,0.1)] ${toneClasses}`}
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
              <p className="text-sm leading-snug flex-1">{toast.text}</p>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-lg text-[#63544F] hover:text-[#342B28] hover:bg-[#F5EBD8]/60 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
