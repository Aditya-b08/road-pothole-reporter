import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { AlertTriangle, LogIn } from 'lucide-react';
import { Navigate } from 'react-router-dom';

const Login = () => {
  const { user, signInWithGoogle, loading } = useAuth();

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-[40px] border border-neutral-200 shadow-2xl max-w-md w-full text-center space-y-8"
      >
        <div className="space-y-4">
          <div className="w-20 h-20 bg-road-yellow rounded-3xl flex items-center justify-center mx-auto shadow-lg">
            <AlertTriangle size={40} className="text-road-black" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">WELCOME BACK</h1>
            <p className="text-neutral-500 font-medium">Sign in to report potholes and track your submissions.</p>
          </div>
        </div>

        <button
          onClick={signInWithGoogle}
          disabled={loading}
          className="w-full flex items-center justify-center gap-4 bg-white border-2 border-neutral-100 py-4 rounded-2xl font-bold text-neutral-700 hover:border-road-yellow hover:bg-neutral-50 transition-all group shadow-sm"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
          <span>Continue with Google</span>
          <LogIn size={18} className="text-neutral-300 group-hover:text-road-black transition-colors" />
        </button>

        <p className="text-xs text-neutral-400 font-medium">
          By continuing, you agree to help make our roads safer for everyone.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
