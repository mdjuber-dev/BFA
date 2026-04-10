import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Star,
  Users,
  Globe,
  Award,
  Search,
  CheckCircle2,
  TrendingUp,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Briefcase,
  DollarSign,
  Rocket,
  FileText,
  Utensils,
  Laptop,
  ShoppingBag,
  Heart,
  Car,
  BookOpen,
  Building2,
  Truck
} from 'lucide-react';
import FranchiseCard from '../components/FranchiseCard';
import AnimatedBackground from '../components/AnimatedBackground';

import { ALL_FRANCHISES } from '../data/franchises';

const FAQ_DATA = [
  {
    question: "How do I start my franchise journey?",
    answer: "Begin by exploring our categories and filtering based on your budget and interests. Once you find a brand you like, submit an application, and our team will guide you through the interview and approval process."
  },
  {
    question: "What is the minimum investment required?",
    answer: "We have opportunities starting from as low as $10,000 for service-based franchises, up to $500,000+ for large-scale retail or food chains."
  },
  {
    question: "Do I need prior business experience?",
    answer: "While experience helps, many franchises provide comprehensive training and operational manuals. We also offer consultancy services to help first-time owners succeed."
  },
  {
    question: "How long does the setup process take?",
    answer: "Depending on the franchise type and location, setup can take anywhere from 2 months (for home-based services) to 8 months (for physical retail stores)."
  }
];

const STEPS = [
  {
    icon: <Search className="w-8 h-8" />,
    title: "Choose",
    description: "Browse 2,500+ proven business models across 20+ categories."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Apply",
    description: "Submit your profile and budget for brand alignment check."
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Setup",
    description: "Get site selection, training, and operational support."
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Earn",
    description: "Launch your business and start generating high ROI."
  }
];

const CATEGORY_ITEMS = [
  { name: 'Food', icon: <Utensils className="w-6 h-6" />, color: 'bg-orange-50 text-orange-600', count: '850+' },
  { name: 'Services', icon: <Laptop className="w-6 h-6" />, color: 'bg-blue-50 text-blue-600', count: '1,200+' },
  { name: 'Retail', icon: <ShoppingBag className="w-6 h-6" />, color: 'bg-purple-50 text-purple-600', count: '640+' },
  { name: 'Health', icon: <Heart className="w-6 h-6" />, color: 'bg-red-50 text-red-600', count: '320+' },
  { name: 'Automotive', icon: <Car className="w-6 h-6" />, color: 'bg-slate-50 text-slate-600', count: '150+' },
  { name: 'Education', icon: <BookOpen className="w-6 h-6" />, color: 'bg-emerald-50 text-emerald-600', count: '280+' },
];

const EXTENDED_CATEGORIES = [
  { name: 'Food & Beverage', icon: <Utensils />, count: '850+ Brands', color: 'from-orange-500 to-red-500' },
  { name: 'Tech & Services', icon: <Laptop />, count: '1,200+ Brands', color: 'from-blue-500 to-indigo-500' },
  { name: 'Retail & Fashion', icon: <ShoppingBag />, count: '640+ Brands', color: 'from-purple-500 to-pink-500' },
  { name: 'Health & Fitness', icon: <Heart />, count: '320+ Brands', color: 'from-red-500 to-rose-500' },
  { name: 'Automotive', icon: <Car />, count: '150+ Brands', color: 'from-slate-500 to-slate-700' },
  { name: 'Education', icon: <BookOpen />, count: '280+ Brands', color: 'from-emerald-500 to-teal-500' },
  { name: 'Real Estate', icon: <Building2 />, count: '120+ Brands', color: 'from-amber-500 to-orange-600' },
  { name: 'Logistics', icon: <Truck />, count: '95+ Brands', color: 'from-cyan-500 to-blue-600' },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const featuredFranchises = ALL_FRANCHISES.slice(0, 3);

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: 'Low Investment',
      description: 'Start your journey with flexible capital options tailored to your budget.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-green-600" />,
      title: 'Easy Setup',
      description: 'Comprehensive support from site selection to grand opening and beyond.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-purple-600" />,
      title: 'High Profit',
      description: 'Proven business models designed for maximum ROI and sustainable growth.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Urban Mart Franchisee',
      content: 'Business For All made the transition from corporate life to business ownership seamless. Their platform is incredibly intuitive.',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
    },
    {
      name: 'David Chen',
      role: 'TechFix Owner',
      content: 'The support and training I received through the platform were top-notch. I was profitable within the first 6 months.',
      avatar: 'https://i.pravatar.cc/150?u=david',
    },
    {
      name: 'Michael Ross',
      role: 'Food Chain Partner',
      content: 'Finding the right franchise was my biggest hurdle. This platform filtered exactly what I needed based on my budget.',
      avatar: 'https://i.pravatar.cc/150?u=michael',
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="overflow-hidden bg-white relative"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 to-indigo-600 z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 lg:pt-56 lg:pb-72 bg-grid-pattern">
        {/* Floating UI Elements for Depth - More Layers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 8, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[15%] left-[8%] w-40 h-40 bg-white/30 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] shadow-2xl hidden xl:flex items-center justify-center"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
              <Zap className="w-8 h-8 text-primary-600" />
            </div>
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 40, 0],
              rotate: [0, -12, 0],
              scale: [1, 0.95, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[55%] right-[6%] w-56 h-56 bg-slate-900/5 backdrop-blur-xl border border-white/10 rounded-[3rem] shadow-2xl hidden xl:flex items-center justify-center"
          >
            <div className="w-20 h-20 bg-white/50 rounded-3xl flex items-center justify-center shadow-inner">
              <BarChart3 className="w-10 h-10 text-slate-800" />
            </div>
          </motion.div>

          <motion.div
            animate={{ 
              x: [0, 20, 0],
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[30%] right-[15%] w-12 h-12 bg-indigo-500/20 rounded-full blur-xl"
          />

          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[15%] left-[25%] w-6 h-6 bg-primary-500/30 rounded-full blur-lg"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.4, 
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 shadow-premium mb-12"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-primary-600 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
                The Future of Franchise Discovery is Here
              </span>
            </motion.div>
            
            <motion.h1 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="font-display text-7xl md:text-[11.5rem] font-black text-slate-900 tracking-tighter mb-12 leading-[0.82] relative"
            >
              Own Your <br />
              <span className="text-gradient relative inline-block">
                Future
                <motion.span
                  animate={{
                    x: ['-100%', '250%'],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 3,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 pointer-events-none"
                />
                {/* Enhanced Text Glow */}
                <div className="absolute inset-0 blur-3xl bg-primary-400/30 -z-10 rounded-full" />
              </span> Today
            </motion.h1>
            
            <p className="max-w-3xl mx-auto text-2xl md:text-3xl text-slate-500 mb-20 leading-relaxed font-medium">
              Empowering the next generation of business owners through curated, high-growth franchise opportunities.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
              <motion.div 
                whileHover={{ 
                  scale: 1.05, 
                  y: -8,
                  boxShadow: "0 25px 50px -12px rgba(2, 105, 199, 0.5)"
                }} 
                whileTap={{ scale: 0.98 }}
                className="relative group"
              >
                <Link 
                  to="/categories" 
                  className="relative z-10 bg-slate-900 text-white px-14 py-7 rounded-[2rem] text-sm font-black uppercase tracking-[0.3em] flex items-center gap-4 overflow-hidden"
                >
                  {/* Button Shine Effect */}
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  />
                  Explore Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                </Link>
                {/* Button Glow Backdrop */}
                <div className="absolute inset-0 bg-primary-600 blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-[2rem]" />
              </motion.div>
              
              <Link 
                to="/#how-it-works" 
                className="text-sm font-black uppercase tracking-[0.3em] text-slate-900 hover:text-primary-600 transition-all flex items-center gap-3 group"
              >
                Watch Demo
                <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-primary-600 group-hover:bg-primary-50 transition-all">
                  <Zap className="w-4 h-4 fill-current" />
                </div>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-32 relative"
          >
            <div className="absolute -inset-20 bg-gradient-to-r from-primary-500/20 to-indigo-500/20 rounded-[5rem] blur-[100px] opacity-30" />
            <div className="relative glass p-6 rounded-[4rem] shadow-premium max-w-6xl mx-auto border-white/40">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600"
                alt="Modern Office"
                className="rounded-[3rem] w-full object-cover h-[600px] md:h-[800px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute -top-12 -right-12 hidden lg:block"
              >
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 max-w-[280px] text-left">
                  <div className="flex gap-1.5 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg font-black text-slate-900 mb-3 tracking-tight leading-tight">"Best platform for startups in 2024"</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">— TechCrunch Review</p>
                </div>
              </motion.div>

              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute -bottom-12 -left-12 hidden lg:block"
              >
                <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl border border-white/10 max-w-[280px] text-left">
                  <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-500/20">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-3xl font-black text-white mb-2 tracking-tighter">98%</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Success Rate for New Owners</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Logo Cloud / Trusted By Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40"
        >
          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {['Forbes', 'TechCrunch', 'Business Insider', 'Entrepreneur', 'Wired'].map((logo) => (
              <span key={logo} className="text-2xl font-display font-black text-slate-900 tracking-tighter">{logo}</span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Trust & Stats Section */}
      <section className="py-24 bg-white relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Active Users', value: '50,000+', icon: <Users className="w-5 h-5" /> },
              { label: 'Franchise Partners', value: '1,200+', icon: <Briefcase className="w-5 h-5" /> },
              { label: 'Success Rate', value: '98%', icon: <TrendingUp className="w-5 h-5" /> },
              { label: 'Countries', value: '25+', icon: <Globe className="w-5 h-5" /> },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-all duration-500 mb-6 border border-slate-100 group-hover:border-primary-100">
                  {stat.icon}
                </div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter mb-2">{stat.value}</p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Carousel */}
      <section className="py-20 bg-white relative z-20 -mt-20 shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Popular Categories</h2>
            <Link to="/categories" className="text-xs font-black uppercase tracking-widest text-primary-600 hover:text-primary-700 transition-colors">View All Opportunities</Link>
          </div>
          
          <div className="relative">
            <motion.div 
              className="flex gap-8 overflow-x-auto pb-10 no-scrollbar cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ right: 0, left: -400 }}
            >
              {CATEGORY_ITEMS.map((cat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="min-w-[220px] bg-white border border-slate-100 p-10 rounded-[3rem] shadow-premium hover:shadow-premium-hover transition-all duration-500 flex flex-col items-center gap-6 group"
                >
                  <div className={`w-16 h-16 ${cat.color} rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-inner`}>
                    {React.cloneElement(cat.icon as React.ReactElement, { className: "w-8 h-8" })}
                  </div>
                  <div className="text-center">
                    <span className="block font-black text-xl text-slate-900 tracking-tight mb-1">{cat.name}</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cat.count} Brands</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore by Industry - New Section */}
      <section className="py-32 bg-white relative overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-600 font-black text-xs uppercase tracking-[0.4em] mb-6 block"
            >
              Industry Focus
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter"
            >
              Explore by <span className="text-gradient">Industry</span>
            </motion.h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
              Dive deep into specific sectors and find the perfect brand that aligns with your expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {EXTENDED_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative h-64 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-500"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay pointer-events-none" />
                
                {/* Border Shine Effect */}
                <div className="absolute inset-0 border border-white/20 rounded-[2.5rem] pointer-events-none" />
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 2,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <div className="absolute inset-0 p-10 flex flex-col justify-between">
                  <div className="w-14 h-14 bg-white/80 backdrop-blur-md border border-white/50 rounded-2xl flex items-center justify-center text-slate-900 shadow-lg group-hover:rotate-6 transition-transform duration-500">
                    {React.cloneElement(cat.icon as React.ReactElement, { className: "w-7 h-7" })}
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-slate-900 mb-2 tracking-tight">{cat.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cat.count}</p>
                  </div>
                </div>
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Bento Grid */}
      <section className="py-40 bg-slate-50/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-600 font-black text-xs uppercase tracking-[0.4em] mb-6 block"
            >
              Our Platform
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter"
            >
              Built for the Next <br /> Generation
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Large Bento Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-8 bento-card p-12 flex flex-col justify-between min-h-[450px] group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10 max-w-md">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-primary-200 group-hover:rotate-6 transition-transform">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="font-display text-4xl font-black text-slate-900 mb-6 tracking-tight">Low Investment, High Velocity</h3>
                <p className="text-slate-500 text-xl font-medium leading-relaxed">
                  We've optimized the capital requirements for every franchise model on our platform, ensuring you get the best ROI in record time.
                </p>
              </div>
              <div className="relative z-10 mt-12 flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="User" />
                  ))}
                </div>
                <p className="text-sm font-bold text-slate-400">Joined by 200+ owners this week</p>
              </div>
            </motion.div>

            {/* Small Bento Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-4 bento-card p-12 bg-slate-900 text-white group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-indigo-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="font-display text-3xl font-black mb-6 tracking-tight">Secured & Verified</h3>
                <p className="text-slate-400 text-lg font-medium leading-relaxed">
                  Every brand is strictly vetted for financial stability and operational excellence.
                </p>
              </div>
            </motion.div>

            {/* Another Small Bento Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-4 bento-card p-12 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-violet-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-indigo-50 rounded-3xl flex items-center justify-center mb-10 shadow-inner group-hover:rotate-12 transition-transform">
                  <BarChart3 className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-display text-3xl font-black text-slate-900 mb-6 tracking-tight">Real-time Analytics</h3>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  Track your application progress and business performance with our advanced dashboard.
                </p>
              </div>
            </motion.div>

            {/* Medium Bento Card */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="md:col-span-8 bento-card p-12 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative z-10">
                <h3 className="font-display text-4xl font-black mb-6 tracking-tight">Global Network</h3>
                <p className="text-slate-300 text-xl font-medium leading-relaxed max-w-lg">
                  Access opportunities across 50+ countries and connect with a global community of entrepreneurs.
                </p>
                <div className="mt-12 flex gap-12">
                  <div className="text-left">
                    <p className="text-4xl font-black text-white">50+</p>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mt-1">Countries</p>
                  </div>
                  <div className="text-left">
                    <p className="text-4xl font-black text-white">2.5k+</p>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mt-1">Brands</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="py-32 relative overflow-hidden shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.03)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/30 rounded-full blur-[80px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Trending Opportunities
              </h2>
              <p className="text-slate-500">
                Hand-picked franchises that are currently seeing high growth and demand.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-primary-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
            >
              View all categories <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFranchises.map((f) => (
              <FranchiseCard
                key={f.id}
                id={f.id}
                title={f.title}
                category={f.category}
                image={f.image}
                investment={f.investment}
                profit={f.profit}
                location={f.location}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-40 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <span className="text-primary-400 font-black text-xs uppercase tracking-[0.3em] mb-6 block">Success Stories</span>
            <h2 className="font-display text-4xl md:text-6xl font-black mb-6 tracking-tight">
              Trusted by <span className="text-primary-400">Entrepreneurs</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg font-medium">
              Join the community of successful business owners who transformed their lives.
            </p>
          </div>

          <div className="relative">
            <motion.div 
              className="flex gap-8 overflow-x-auto pb-12 no-scrollbar cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ right: 0, left: -400 }}
            >
              {testimonials.map((t, idx) => (
                <motion.div
                  key={idx}
                  className="min-w-[350px] md:min-w-[450px] bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] relative group"
                >
                  <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star className="w-20 h-20 text-white" />
                  </div>
                  <div className="flex items-center gap-5 mb-10">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full blur opacity-40" />
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="relative w-16 h-16 rounded-full border-2 border-white/20 object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-white tracking-tight">{t.name}</h4>
                      <p className="text-sm text-primary-400 font-bold uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-slate-300 italic text-xl leading-relaxed mb-10 relative z-10">
                    "{t.content}"
                  </p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Scroll Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === 0 ? 'w-8 bg-primary-500' : 'w-2 bg-white/20'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-100/20 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-primary-50 rounded-[2rem] flex items-center justify-center text-primary-600 mx-auto mb-6 shadow-inner">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-5xl font-black text-slate-900 mb-2">500+</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Franchise Owners</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center text-indigo-600 mx-auto mb-6 shadow-inner">
                <Briefcase className="w-10 h-10" />
              </div>
              <h3 className="text-5xl font-black text-slate-900 mb-2">50+</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Business Models</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center text-blue-600 mx-auto mb-6 shadow-inner">
                <TrendingUp className="w-10 h-10" />
              </div>
              <h3 className="text-5xl font-black text-slate-900 mb-2">10K+</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Active Users</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-40 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <span className="text-primary-400 font-black text-xs uppercase tracking-[0.3em] mb-6 block">The Process</span>
            <h2 className="font-display text-4xl md:text-6xl font-black mb-6 tracking-tight">
              How It <span className="text-primary-400">Works</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">
              Four simple steps to launch your dream business and achieve financial freedom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary-600/0 via-primary-600/50 to-primary-600/0 -translate-y-1/2" />
            
            {STEPS.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] text-center group hover:bg-white/10 transition-all duration-500"
              >
                <div className="w-20 h-20 bg-primary-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-600/20 group-hover:scale-110 transition-transform duration-500">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-black mb-4">{step.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{step.description}</p>
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center font-black text-sm shadow-lg">
                  0{idx + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-[120px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-primary-600 font-black text-xs uppercase tracking-[0.3em] mb-6 block">Support</span>
            <h2 className="font-display text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Frequently Asked <br /> Questions
            </h2>
          </div>

          <div className="space-y-6">
            {FAQ_DATA.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Animated Background for CTA */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-1/2 -left-1/2 w-full h-full bg-white rounded-full blur-[100px]"
              />
              <motion.div
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              />
            </div>
            
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 border-4 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 border-4 border-white rounded-full translate-x-1/3 translate-y-1/3" />
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">
              Ready to be your own boss?
            </h2>
            <p className="text-primary-100 text-lg mb-12 max-w-2xl mx-auto">
              Join thousands of successful business owners who found their perfect match on our platform.
            </p>
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }} 
              whileTap={{ scale: 0.95 }} 
              className="inline-block"
            >
              <Link
                to="/categories"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-primary-600 via-indigo-600 to-violet-600 text-white px-12 py-6 rounded-[2rem] font-black text-xl shadow-xl shadow-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/40 transition-all duration-500 group"
              >
                Get Started Now
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
  key?: React.Key;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-10 py-8 flex items-center justify-between text-left hover:bg-white transition-colors"
      >
        <span className="text-xl font-black text-slate-900 tracking-tight">{question}</span>
        <div className={`w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-6 h-6" />
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-10 pb-10 text-slate-500 text-lg font-medium leading-relaxed">
          {answer}
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg text-center">
      <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-3 text-primary-600">
        {icon}
      </div>
      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">{label}</p>
      <p className="text-xl font-extrabold text-slate-900">{value}</p>
    </div>
  );
}
