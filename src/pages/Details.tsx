import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  TrendingUp, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowLeft,
  Info,
  ArrowRight,
  ShieldCheck,
  Award,
  Globe,
  Users
} from 'lucide-react';
import { ALL_FRANCHISES } from '../data/franchises';

export default function Details() {
  const { id } = useParams();
  const franchise = ALL_FRANCHISES.find(f => f.id === id);

  if (!franchise) {
    return <Navigate to="/categories" replace />;
  }

  return (
    <div className="bg-white min-h-screen pb-40">
      {/* Hero Header */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={franchise.image}
            alt={franchise.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </motion.div>
        
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-24 md:pb-32">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/categories"
                className="inline-flex items-center gap-3 text-white/60 hover:text-white mb-12 transition-all hover:-translate-x-2 font-black uppercase tracking-[0.3em] text-[10px] group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:scale-125 transition-transform" />
                Back to Marketplace
              </Link>
              
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                <div className="max-w-4xl">
                  <div className="flex items-center gap-4 mb-10">
                    <span className="bg-primary-600 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white shadow-2xl shadow-primary-500/20">
                      {franchise.category}
                    </span>
                    <div className="flex items-center gap-2 text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">
                      <MapPin className="w-4 h-4" />
                      {franchise.location}
                    </div>
                  </div>
                  <h1 className="font-display text-7xl md:text-[12rem] font-black text-white tracking-tighter leading-[0.8] mb-8">
                    {franchise.title}
                  </h1>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex-shrink-0"
                >
                  <Link
                    to={`/apply/${franchise.id}`}
                    className="bg-white text-slate-900 px-16 py-8 rounded-[3rem] font-black text-xl shadow-2xl hover:bg-primary-600 hover:text-white transition-all duration-500 text-center uppercase tracking-[0.2em] block group"
                  >
                    Start Application
                    <ArrowRight className="inline-block ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-20 rounded-[4rem] shadow-premium border border-slate-100"
            >
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-primary-50 rounded-[2rem] flex items-center justify-center text-primary-600 shadow-inner">
                  <Info className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl font-black text-slate-900 tracking-tight">
                  The Opportunity
                </h2>
              </div>
              <p className="text-slate-500 text-2xl leading-relaxed mb-20 font-medium">
                {franchise.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {franchise.features.map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-6 p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-xl hover:border-primary-200 transition-all duration-500"
                  >
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-green-500 shadow-sm group-hover:bg-green-50 transition-colors">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <span className="text-slate-900 font-black text-lg tracking-tight leading-tight pt-2">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Performance Stats */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 p-12 md:p-20 rounded-[4rem] shadow-2xl border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[100px]" />
              <h2 className="font-display text-4xl font-black text-white mb-16 tracking-tight relative z-10">Performance Metrics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
                {franchise.stats.map((stat, idx) => (
                  <div key={idx} className="text-center group">
                    <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-primary-400 mx-auto mb-8 border border-white/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      {React.createElement(stat.icon, { className: "w-8 h-8" })}
                    </div>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.3em] mb-3">{stat.label}</p>
                    <p className="text-3xl font-black text-white tracking-tighter">{stat.value}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-12">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white p-12 rounded-[4rem] shadow-premium border border-slate-100"
              >
                <h3 className="font-display text-3xl font-black mb-12 tracking-tight text-slate-900">Investment</h3>
                
                <div className="space-y-10 mb-16">
                  <SidebarStat icon={<DollarSign className="w-6 h-6 text-primary-600" />} label="Total Investment" value={franchise.investment} />
                  <SidebarStat icon={<TrendingUp className="w-6 h-6 text-emerald-600" />} label="Expected Profit" value={franchise.profit} />
                  <SidebarStat icon={<Clock className="w-6 h-6 text-indigo-600" />} label="Setup Time" value={franchise.setupTime} />
                </div>

                <div className="space-y-4">
                  <Link
                    to={`/apply/${franchise.id}`}
                    className="block w-full bg-slate-900 text-white text-center py-8 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-primary-600 transition-all duration-500 shadow-xl hover:shadow-primary-200"
                  >
                    Start Application
                  </Link>
                  <button className="w-full py-8 bg-slate-50 text-slate-600 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-100 transition-all">
                    Download Brochure
                  </button>
                </div>

                <div className="mt-12 pt-12 border-t border-slate-50 flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 shadow-inner">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none mb-1.5">Verified Brand</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Secure Application</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-primary-600 p-12 rounded-[4rem] shadow-2xl shadow-primary-200 relative overflow-hidden group"
              >
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                <h4 className="font-black text-white mb-6 text-2xl tracking-tight relative z-10">Need Guidance?</h4>
                <p className="text-white/80 text-lg mb-12 font-medium leading-relaxed relative z-10">
                  Our expert consultants are ready to help you navigate the franchise landscape.
                </p>
                <button className="text-white font-black text-[10px] flex items-center gap-4 hover:gap-6 transition-all uppercase tracking-[0.3em] relative z-10 group">
                  Book a Strategy Call <ArrowRight className="w-6 h-6" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-inner group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-2">{label}</p>
        <p className="text-2xl font-black tracking-tight text-slate-900">{value}</p>
      </div>
    </div>
  );
}
