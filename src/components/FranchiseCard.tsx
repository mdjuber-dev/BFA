import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TrendingUp, MapPin, DollarSign, ArrowRight } from 'lucide-react';

interface FranchiseCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  investment: string;
  profit: string;
  location: string;
  description: string;
  key?: string | number;
}

export default function FranchiseCard({
  id,
  title,
  category,
  image,
  investment,
  profit,
  location,
  description,
}: FranchiseCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -12,
        scale: 1.02,
        boxShadow: "0 50px 100px -20px rgba(0, 0, 0, 0.25)"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-200/60 transition-all duration-500 hover:border-primary-200 relative"
    >
      {/* Border Shine Effect */}
      <div className="absolute inset-0 rounded-[2.5rem] border-2 border-transparent group-hover:border-primary-500/10 transition-all duration-500 pointer-events-none z-20" />
      
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1)"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Image Shimmer on Hover */}
        <motion.div 
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity"
        />

        <div className="absolute top-6 left-6">
          <span className="glass px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-primary-700 shadow-sm">
            {category}
          </span>
        </div>
      </div>

      <div className="p-8">
        <h3 className="font-display font-black text-2xl text-slate-900 mb-3 group-hover:text-primary-600 transition-colors tracking-tight">
          {title}
        </h3>
        <p className="text-slate-500 text-base line-clamp-2 mb-8 leading-relaxed font-medium">
          {description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:bg-primary-50 transition-colors">
            <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1 group-hover:text-primary-400">Investment</p>
            <p className="text-sm font-black text-slate-900 group-hover:text-primary-700">{investment}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:bg-emerald-50 transition-colors">
            <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1 group-hover:text-emerald-400">Est. Profit</p>
            <p className="text-sm font-black text-slate-900 group-hover:text-emerald-700">{profit}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-400">
            <MapPin className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">{location}</span>
          </div>
          <Link
            to={`/details/${id}`}
            className="text-xs font-black text-primary-600 hover:text-primary-700 transition-all flex items-center gap-2 group/btn"
          >
            Explore
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
