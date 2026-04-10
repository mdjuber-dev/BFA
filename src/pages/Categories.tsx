import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Utensils, 
  Laptop, 
  ShoppingBag, 
  Heart, 
  Car, 
  Building, 
  ChevronDown, 
  Check, 
  X,
  Filter,
  Building2,
  Truck
} from 'lucide-react';
import FranchiseCard from '../components/FranchiseCard';
import { ALL_FRANCHISES } from '../data/franchises';

const CATEGORIES = [
  { name: 'All', icon: <Building className="w-4 h-4" /> },
  { name: 'Food', icon: <Utensils className="w-4 h-4" /> },
  { name: 'Services', icon: <Laptop className="w-4 h-4" /> },
  { name: 'Retail', icon: <ShoppingBag className="w-4 h-4" /> },
  { name: 'Health', icon: <Heart className="w-4 h-4" /> },
  { name: 'Automotive', icon: <Car className="w-4 h-4" /> },
];

const INDUSTRIES = [
  { name: 'Food', icon: <Utensils className="w-4 h-4" /> },
  { name: 'Services', icon: <Laptop className="w-4 h-4" /> },
  { name: 'Retail', icon: <ShoppingBag className="w-4 h-4" /> },
  { name: 'Health', icon: <Heart className="w-4 h-4" /> },
  { name: 'Automotive', icon: <Car className="w-4 h-4" /> },
  { name: 'Logistics', icon: <Truck className="w-4 h-4" /> },
  { name: 'Real Estate', icon: <Building2 className="w-4 h-4" /> },
];

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [isIndustryMenuOpen, setIsIndustryMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsIndustryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleIndustry = (industryName: string) => {
    setSelectedIndustries(prev => 
      prev.includes(industryName) 
        ? prev.filter(i => i !== industryName) 
        : [...prev, industryName]
    );
  };

  const filteredFranchises = ALL_FRANCHISES.filter((f) => {
    const matchesCategory = activeCategory === 'All' || f.category === activeCategory;
    const matchesSearch = f.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         f.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(f.category);
    
    return matchesCategory && matchesSearch && matchesIndustry;
  });

  return (
    <div className="bg-slate-50/50 min-h-screen pt-32 pb-40 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-24 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-600 font-black text-[10px] uppercase tracking-[0.4em] mb-8 block"
          >
            Marketplace
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]"
          >
            Explore <span className="text-gradient">Opportunities</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-2xl mx-auto text-xl font-medium leading-relaxed"
          >
            Discover high-performing franchises curated by our experts. 
            Filter by industry, budget, and location to find your perfect match.
          </motion.p>
        </div>

        {/* Filters & Search */}
        <div className="space-y-8 mb-24">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-grow relative group">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 group-focus-within:text-primary-600 transition-colors" />
              <input
                type="text"
                placeholder="Search by brand, industry, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-20 pr-8 py-8 bg-white border border-slate-200 rounded-[3rem] focus:ring-[12px] focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all shadow-premium text-xl font-medium placeholder:text-slate-300"
              />
            </div>

            {/* Industry Multi-select */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsIndustryMenuOpen(!isIndustryMenuOpen)}
                className={`flex items-center gap-6 px-10 py-8 bg-white border border-slate-200 rounded-[3rem] shadow-premium hover:border-primary-300 transition-all min-w-[280px] justify-between group ${isIndustryMenuOpen ? 'ring-[12px] ring-primary-500/5 border-primary-500' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${selectedIndustries.length > 0 ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <Filter className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5">Filter</p>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-widest">
                      {selectedIndustries.length > 0 
                        ? `${selectedIndustries.length} Selected` 
                        : 'Industries'}
                    </p>
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-500 ${isIndustryMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isIndustryMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="absolute right-0 mt-6 w-80 bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-6 z-50 overflow-hidden"
                  >
                    <div className="space-y-1">
                      {INDUSTRIES.map((industry) => (
                        <button
                          key={industry.name}
                          onClick={() => toggleIndustry(industry.name)}
                          className={`w-full flex items-center justify-between px-6 py-5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                            selectedIndustries.includes(industry.name)
                              ? 'bg-primary-50 text-primary-600'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${selectedIndustries.includes(industry.name) ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-400'}`}>
                              {industry.icon}
                            </div>
                            {industry.name}
                          </div>
                          {selectedIndustries.includes(industry.name) && (
                            <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    {selectedIndustries.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-slate-50">
                        <button
                          onClick={() => setSelectedIndustries([])}
                          className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                        >
                          Clear Selection
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-4 px-10 py-6 rounded-[3rem] font-black text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-500 ${
                  activeCategory === cat.name
                    ? 'bg-slate-900 text-white shadow-2xl shadow-slate-300'
                    : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-50 hover:text-slate-600 hover:border-slate-300'
                }`}
              >
                <span className={activeCategory === cat.name ? 'text-primary-400' : 'text-slate-300'}>
                  {cat.icon}
                </span>
                {cat.name}
              </button>
            ))}
            
            {/* Selected Industry Tags */}
            <AnimatePresence>
              {selectedIndustries.map(industry => (
                <motion.button
                  key={industry}
                  initial={{ opacity: 0, scale: 0.8, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -10 }}
                  onClick={() => toggleIndustry(industry)}
                  className="flex items-center gap-3 px-8 py-6 bg-primary-600 text-white rounded-[3rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-primary-200 group hover:bg-primary-700 transition-colors"
                >
                  {industry}
                  <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredFranchises.map((f) => (
              <motion.div
                key={f.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <FranchiseCard
                  id={f.id}
                  title={f.title}
                  category={f.category}
                  image={f.image}
                  investment={f.investment}
                  profit={f.profit}
                  location={f.location}
                  description={f.description}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredFranchises.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-40"
          >
            <div className="bg-slate-100 w-32 h-32 rounded-[3rem] flex items-center justify-center mx-auto mb-10 shadow-inner">
              <Search className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">No results found</h3>
            <p className="text-slate-500 text-lg font-medium max-w-md mx-auto leading-relaxed">
              We couldn't find any franchises matching your current filters. Try expanding your search.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setSelectedIndustries([]);
              }}
              className="mt-10 bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-600 transition-all shadow-xl hover:shadow-primary-200"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
