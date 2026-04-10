import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Bell, 
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Briefcase,
  LogOut,
  Loader2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Award,
  Calendar,
  User
} from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'applications'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().createdAt?.toDate().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        }) || 'Just now'
      }));
      setApplications(apps);
      setLoading(false);
    }, (error) => {
      console.error('Firestore error:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved': return 'bg-green-50 text-green-600 border-green-100';
      case 'pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50/50 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 bg-white border-r border-slate-200/60 p-8 relative z-20">
        <div className="flex items-center gap-4 mb-16 px-2">
          <div className="bg-gradient-to-br from-primary-600 to-indigo-600 p-3 rounded-2xl shadow-xl shadow-primary-200">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-black text-2xl tracking-tighter text-slate-900">
            Console
          </span>
        </div>

        <nav className="space-y-2 flex-grow">
          <SidebarLink icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" active />
          <SidebarLink icon={<FileText className="w-5 h-5" />} label="Applications" />
          <SidebarLink icon={<Briefcase className="w-5 h-5" />} label="Portfolio" />
          <div className="pt-10 pb-4 px-4">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">System</p>
          </div>
          <SidebarLink icon={<Bell className="w-5 h-5" />} label="Inbox" />
          <SidebarLink icon={<Settings className="w-5 h-5" />} label="Settings" />
        </nav>

        <div className="mt-auto">
          <div className="p-6 bg-slate-900 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/20 rounded-full blur-[40px] -mr-12 -mt-12 group-hover:bg-primary-600/30 transition-colors" />
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-primary-500/20 uppercase">
                {user?.name?.substring(0, 2)}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-black text-white truncate">{user?.name?.split(' ')[0]}</p>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Pro Member</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-all flex items-center justify-center gap-3 relative z-10"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto relative bg-grid-pattern">
        <header className="sticky top-0 z-30 px-12 py-8 flex justify-between items-center bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
          <div>
            <h2 className="font-display text-2xl font-black text-slate-900 tracking-tighter">Control Center</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Overview & Analytics</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group hidden xl:block">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-primary-600 transition-colors" />
              <input
                type="text"
                placeholder="Search console..."
                className="pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-8 focus:ring-primary-500/5 focus:border-primary-500 outline-none transition-all text-xs font-bold w-72"
              />
            </div>
            <button className="relative p-3.5 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-primary-600 transition-all shadow-sm group">
              <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-primary-600 border-2 border-white rounded-full" />
            </button>
          </div>
        </header>

        <div className="p-12 max-w-7xl mx-auto relative z-10">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-48 gap-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-primary-100 rounded-full" />
                <div className="w-16 h-16 border-4 border-primary-600 rounded-full border-t-transparent animate-spin absolute top-0 left-0" />
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Initializing Console...</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Welcome Banner */}
              <div className="mb-12 p-10 rounded-[3rem] bg-gradient-to-r from-primary-600 via-indigo-600 to-violet-600 relative overflow-hidden shadow-2xl shadow-primary-200">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32" />
                <div className="relative z-10">
                  <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
                    Welcome back, {user?.name?.split(' ')[0]}!
                  </h1>
                  <p className="text-white/80 text-lg font-medium max-w-xl leading-relaxed">
                    You have {applications.length} active applications. Two brands are waiting for your response to move to the next stage.
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <DashboardStat
                  icon={<FileText className="w-6 h-6" />}
                  label="Applications"
                  value={applications.length.toString().padStart(2, '0')}
                  trend="+2 this month"
                  color="bg-primary-600"
                />
                <DashboardStat
                  icon={<CheckCircle2 className="w-6 h-6" />}
                  label="Approved"
                  value={applications.filter(a => a.status?.toLowerCase() === 'approved').length.toString().padStart(2, '0')}
                  trend="Ready for setup"
                  color="bg-emerald-500"
                />
                <DashboardStat
                  icon={<TrendingUp className="w-6 h-6" />}
                  label="Success Score"
                  value="92"
                  trend="Top 5% of users"
                  color="bg-amber-500"
                />
              </div>

              {/* Recent Applications */}
              <div className="bg-white rounded-[3rem] shadow-premium border border-slate-200/60 overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-display text-xl font-black text-slate-900 tracking-tight">Active Submissions</h3>
                  <Link to="/categories" className="text-[10px] font-black uppercase tracking-widest text-primary-600 hover:text-primary-700 transition-colors flex items-center gap-2 group">
                    Explore More
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {applications.length > 0 ? applications.map((app, idx) => (
                    <motion.div 
                      key={app.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      className="px-10 py-8 hover:bg-slate-50/50 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-8"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-slate-100 rounded-[1.5rem] overflow-hidden flex-shrink-0 border border-slate-200 group-hover:scale-105 transition-transform duration-500">
                          <img 
                            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=200" 
                            alt="Franchise"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 tracking-tight mb-1">{app.franchiseTitle || 'Franchise Opportunity'}</h4>
                          <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                              <Calendar className="w-3 h-3" />
                              {app.date}
                            </span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest">ID: {app.id.substring(0, 8)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-10">
                        <div className="text-right">
                          <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(app.status)}`}>
                            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                              app.status?.toLowerCase() === 'approved' ? 'bg-green-600' :
                              app.status?.toLowerCase() === 'pending' ? 'bg-amber-600' :
                              'bg-slate-600'
                            }`} />
                            {app.status || 'Pending'}
                          </span>
                        </div>
                        <button className="p-3.5 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all">
                          <ChevronDown className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  )) : (
                    <div className="px-10 py-32 text-center">
                      <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <Briefcase className="w-10 h-10 text-slate-300" />
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">No active applications</h3>
                      <p className="text-slate-500 text-lg font-medium max-w-xs mx-auto mb-10 leading-relaxed">
                        Your journey starts with a single application. Explore our marketplace to find your match.
                      </p>
                      <Link
                        to="/categories"
                        className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-600 transition-all shadow-xl hover:shadow-primary-200"
                      >
                        Browse Marketplace
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all group ${
        active
          ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-100'
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <div className={`${active ? 'text-primary-600' : 'text-slate-400 group-hover:text-primary-600'} transition-colors`}>
        {icon}
      </div>
      {label}
    </button>
  );
}

function DashboardStat({ label, value, trend, icon, color }: { label: string; value: string; trend: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-premium hover:shadow-premium-hover transition-all duration-500 group">
      <div className="flex justify-between items-start mb-8">
        <div className={`p-4 ${color} rounded-2xl text-white shadow-lg group-hover:rotate-6 transition-transform duration-500`}>
          {icon}
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full">{trend}</span>
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
        <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{value}</h4>
      </div>
    </div>
  );
}
