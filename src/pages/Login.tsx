import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogIn, Mail, Lock, ArrowRight, Briefcase, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import toast from 'react-hot-toast';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (error: any) {
      console.error('Login error:', error);
      let message = 'Failed to sign in';
      if (error.code === 'auth/user-not-found') message = 'No account found with this email';
      if (error.code === 'auth/wrong-password') message = 'Incorrect password';
      if (error.code === 'auth/invalid-email') message = 'Invalid email format';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success('Signed in with Google!');
      navigate(from, { replace: true });
    } catch (error: any) {
      console.error('Google login error:', error);
      toast.error(error.message || 'Google sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white overflow-hidden relative">
      <AnimatedBackground />
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 relative z-10 bg-white">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md w-full mx-auto"
        >
          <motion.div
            whileHover={{ x: -5 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            <Link to="/" className="inline-flex items-center gap-3 text-slate-400 hover:text-primary-600 mb-16 transition-all font-black uppercase tracking-[0.3em] text-[10px] group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </motion.div>

          <div className="mb-12">
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Welcome Back</h1>
            <p className="text-slate-500 text-lg font-medium">Enter your credentials to access your console.</p>
          </div>

          <div className="space-y-6">
            <motion.button
              onClick={handleGoogleLogin}
              disabled={loading}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.05)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-4 py-5 bg-white border border-slate-200 rounded-2xl text-sm font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </motion.button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em]">
                <span className="bg-white px-4 text-slate-400">Or email login</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary-600 transition-colors" />
                  <motion.input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    whileHover={{ scale: 1.005, borderColor: "rgba(37, 99, 235, 0.2)" }}
                    whileFocus={{ scale: 1.01, boxShadow: "0 0 25px rgba(37, 99, 235, 0.1)", borderColor: "rgba(37, 99, 235, 0.5)" }}
                    transition={{ duration: 0.2 }}
                    className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-sm font-bold"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center ml-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Password</label>
                  <motion.button 
                    type="button" 
                    whileHover={{ scale: 1.05, color: "#2563eb" }}
                    whileTap={{ scale: 0.95 }}
                    className="text-[10px] font-black text-primary-600 uppercase tracking-widest hover:underline"
                  >
                    Forgot?
                  </motion.button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary-600 transition-colors" />
                  <motion.input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    whileHover={{ scale: 1.005, borderColor: "rgba(37, 99, 235, 0.2)" }}
                    whileFocus={{ scale: 1.01, boxShadow: "0 0 25px rgba(37, 99, 235, 0.1)", borderColor: "rgba(37, 99, 235, 0.5)" }}
                    transition={{ duration: 0.2 }}
                    className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-sm font-bold"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(37, 99, 235, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-primary-600 transition-all duration-500 shadow-xl hover:shadow-primary-200 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Sign In to Console
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-center text-sm font-medium text-slate-500 pt-8">
              Don't have an account?{' '}
              <Link to="/signup">
                <motion.span 
                  whileHover={{ color: "#1d4ed8", scale: 1.05 }}
                  className="text-primary-600 font-black hover:underline inline-block"
                >
                  Create Account
                </motion.span>
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:block flex-1 relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-indigo-600/20 to-violet-600/20" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40 mix-blend-overlay" />
        
        <div className="absolute inset-0 flex items-center justify-center p-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10 text-center"
          >
            <div className="w-24 h-24 bg-white/10 backdrop-blur-3xl rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 border border-white/10 shadow-2xl">
              <ShieldCheck className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-5xl font-black text-white tracking-tighter mb-8 leading-tight">
              The most secure way to <br /> <span className="text-primary-400">scale your business.</span>
            </h2>
            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <p className="text-4xl font-black text-white tracking-tighter mb-2">500+</p>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Brands</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-4xl font-black text-white tracking-tighter mb-2">99.9%</p>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Success Rate</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-32 h-32 bg-primary-600/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}
