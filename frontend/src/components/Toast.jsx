import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const styles = {
    success: { bg: 'bg-green-50 border-green-300', text: 'text-green-800', Icon: CheckCircle, iconColor: 'text-green-500' },
    error: { bg: 'bg-red-50 border-red-300', text: 'text-red-800', Icon: XCircle, iconColor: 'text-red-500' },
    warning: { bg: 'bg-amber-50 border-amber-300', text: 'text-amber-800', Icon: AlertCircle, iconColor: 'text-amber-500' },
    info: { bg: 'bg-blue-50 border-blue-300', text: 'text-blue-800', Icon: Info, iconColor: 'text-blue-500' },
  };
  const s = styles[toast.type] || styles.info;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border shadow-md slide-up ${s.bg}`}>
      <s.Icon size={18} className={`mt-0.5 flex-shrink-0 ${s.iconColor}`} />
      <p className={`flex-1 text-sm font-medium ${s.text}`}>{toast.message}</p>
      <button onClick={() => onRemove(toast.id)} className="text-gray-400 hover:text-gray-600">
        <X size={15} />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-4), { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export default ToastContext;
