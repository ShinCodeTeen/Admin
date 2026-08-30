import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl p-12 border border-blush-200 text-center shadow-soft max-w-lg mx-auto my-12">
      <div className="w-16 h-16 bg-blush-50 text-fem-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-blush-200">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">404 - Page Not Found</h2>
      <p className="text-slate-500 text-sm mb-6">
        The page or resource you are looking for does not exist or has been relocated.
      </p>
      <button
        onClick={() => navigate('/products')}
        className="px-6 py-3 rounded-full bg-gradient-to-r from-fem-500 to-blush-600 hover:from-fem-600 hover:to-blush-700 text-white font-semibold text-sm shadow-pink-glow transition-all flex items-center gap-2 mx-auto"
      >
        <Home className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </button>
    </div>
  );
};
