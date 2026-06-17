import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info, Zap } from 'lucide-react';

export default function Toast({ id, message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const styles = {
    success: {
      container: 'bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/60 shadow-lg shadow-emerald-500/10',
      text: 'text-emerald-900',
      icon: 'text-emerald-600',
    },
    error: {
      container: 'bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/60 shadow-lg shadow-red-500/10',
      text: 'text-red-900',
      icon: 'text-red-600',
    },
    warning: {
      container: 'bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200/60 shadow-lg shadow-amber-500/10',
      text: 'text-amber-900',
      icon: 'text-amber-600',
    },
    info: {
      container: 'bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200/60 shadow-lg shadow-cyan-500/10',
      text: 'text-cyan-900',
      icon: 'text-cyan-600',
    },
  };

  const icons = {
    success: <CheckCircle className={`h-5 w-5 ${styles[type].icon} flex-shrink-0`} />,
    error: <AlertCircle className={`h-5 w-5 ${styles[type].icon} flex-shrink-0`} />,
    warning: <AlertTriangle className={`h-5 w-5 ${styles[type].icon} flex-shrink-0`} />,
    info: <Info className={`h-5 w-5 ${styles[type].icon} flex-shrink-0`} />,
  };

  return (
    <div
      className={`${styles[type].container} flex items-center gap-4 px-5 py-4 rounded-xl backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300 max-w-sm border-l-4`}
      style={{ borderLeftColor: type === 'success' ? '#059669' : type === 'error' ? '#dc2626' : type === 'warning' ? '#d97706' : '#0891b2' }}
    >
      <div className="flex-shrink-0">{icons[type]}</div>
      <p className={`flex-1 text-sm font-semibold ${styles[type].text}`}>{message}</p>
      <button
        onClick={() => onClose(id)}
        className={`flex-shrink-0 ml-2 transition-all duration-200 hover:scale-110 ${styles[type].text} opacity-60 hover:opacity-100`}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
