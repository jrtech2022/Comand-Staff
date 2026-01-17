import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string;
  visible: boolean;
}

const Toast: React.FC<ToastProps> = ({ message, visible }) => {
  return (
    <div
      className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-500/30 transition-all duration-300 z-50 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <CheckCircle2 size={20} className="text-blue-200" />
      <span className="font-medium text-sm">{message}</span>
    </div>
  );
};

export default Toast;