import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  Loader2, 
  ArrowRight,
  MapPin,
  DollarSign,
  Briefcase,
  Users
} from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

import { ALL_FRANCHISES } from '../data/franchises';

export default function Apply() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const franchise = ALL_FRANCHISES.find(f => f.id === id);
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    budget: '',
    location: '',
    experience: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('You must be logged in to apply');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'applications'), {
        userId: user.uid,
        franchiseId: id,
        franchiseTitle: franchise?.title || 'Franchise Opportunity',
        status: 'Pending',
        budget: formData.budget,
        location: formData.location,
        experience: formData.experience,
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      toast.success('Application submitted!');
    } catch (error: any) {
      console.error('Application error:', error);
      toast.error(error.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (!franchise) return <Navigate to="/categories" replace />;

  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-40 bg-grid-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div className="mb-16 text-center">
                <Link
                  to={`/details/${id}`}
                  className="inline-flex items-center gap-3 text-slate-400 hover:text-primary-600 mb-10 transition-all hover:-translate-x-2 font-black uppercase tracking-[0.3em] text-[10px] group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:scale-125 transition-transform" />
                  Back to Details
                </Link>
                <h1 className="font-display text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
                  Start Your <span className="text-gradient">Journey</span>
                </h1>
                <p className="text-slate-500 text-xl font-medium max-w-xl mx-auto leading-relaxed">
                  Apply for <span className="text-slate-900 font-black">{franchise.title}</span>. 
                  Our team will review your application within 24 hours.
                </p>
              </div>

              {/* Form Card */}
              <div className="bg-white p-10 md:p-20 rounded-[4rem] shadow-premium border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5 }}
                    className="h-full bg-gradient-to-r from-primary-600 to-indigo-600"
                  />
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <FormInput 
                      label="Full Name" 
                      type="text" 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <FormInput 
                      label="Email Address" 
                      type="email" 
                      placeholder="john@example.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <FormInput 
                      label="Phone Number" 
                      type="tel" 
                      placeholder="+1 (555) 000-0000" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                    <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">
                        Investment Budget
                      </label>
                      <div className="relative group">
                        <DollarSign className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary-600 transition-colors" />
                        <select
                          required
                          className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-lg font-medium appearance-none cursor-pointer"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        >
                          <option value="">Select a range</option>
                          <option value="20-50k">$20,000 - $50,000</option>
                          <option value="50-100k">$50,000 - $100,000</option>
                          <option value="100-250k">$100,000 - $250,000</option>
                          <option value="250k+">$250,000+</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">
                      Preferred Location
                    </label>
                    <div className="relative group">
                      <MapPin className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary-600 transition-colors" />
                      <input
                        type="text"
                        required
                        placeholder="City, State or Region"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-lg font-medium placeholder:text-slate-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">
                      Business Experience & Goals
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us about your professional background and why you're interested in this franchise..."
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      className="w-full px-8 py-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-lg font-medium placeholder:text-slate-300 resize-none"
                    />
                  </div>

                  <div className="pt-8">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-primary-600 transition-all duration-500 shadow-xl hover:shadow-primary-200 flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-12 pt-12 border-t border-slate-100 flex items-center gap-4 text-slate-400">
                    <ShieldCheck className="w-6 h-6 text-green-500" />
                    <p className="text-[10px] font-black uppercase tracking-widest">
                      Your information is secure and confidential.
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="bg-white p-20 rounded-[4rem] shadow-premium border border-slate-100 max-w-2xl mx-auto">
                <div className="w-32 h-32 bg-green-50 rounded-[3rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
                  <CheckCircle2 className="w-16 h-16 text-green-500" />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter">Application Received!</h2>
                <p className="text-slate-500 text-xl font-medium mb-12 leading-relaxed">
                  Thank you for your interest in <span className="text-slate-900 font-black">{franchise.title}</span>. 
                  Our advisors will contact you shortly to discuss the next steps.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link
                    to="/dashboard"
                    className="bg-slate-900 text-white px-12 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-600 transition-all shadow-xl hover:shadow-primary-200"
                  >
                    Go to Dashboard
                  </Link>
                  <Link
                    to="/categories"
                    className="bg-slate-50 text-slate-900 px-12 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-100 transition-all"
                  >
                    Explore More
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FormInput({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-4">
      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-6">
        {label}
      </label>
      <input
        {...props}
        className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-lg font-medium placeholder:text-slate-300"
      />
    </div>
  );
}

function Navigate({ to, replace }: { to: string; replace?: boolean }) {
  const navigate = useNavigate();
  React.useEffect(() => {
    navigate(to, { replace });
  }, [navigate, to, replace]);
  return null;
}
