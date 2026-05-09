"use client";

import { useEffect } from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  const icons = {
    success: <CheckCircle className="w-4 h-4 text-green-400 shrink-0" aria-hidden="true" />,
    error: <AlertCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />,
    info: <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-[60] flex items-center gap-3 px-4 py-3 bg-gray-900 text-white rounded-xl shadow-xl max-w-xs sm:max-w-sm w-full sm:w-auto"
    >
      {icons[type]}
      <p className="text-sm font-medium flex-1">{message}</p>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-gray-400 hover:text-white transition-colors shrink-0"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
