import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Twitter, Linkedin, Facebook, Instagram, Globe, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-32 pb-12 text-white relative overflow-hidden">
      {/* Background Decorative Elements for Footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary-600/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="bg-gradient-to-br from-primary-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-primary-500/20 group-hover:rotate-6 transition-transform">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-black text-3xl tracking-tighter">
                BFA<span className="text-primary-500">.</span>
              </span>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium max-w-sm">
              Empowering the next generation of business owners through curated, high-growth franchise opportunities.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Twitter className="w-5 h-5" />} />
              <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
              <SocialIcon icon={<Facebook className="w-5 h-5" />} />
              <SocialIcon icon={<Instagram className="w-5 h-5" />} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-black text-white mb-8 uppercase tracking-[0.3em] text-[10px]">Platform</h4>
            <ul className="space-y-4">
              <FooterLink to="/categories">Marketplace</FooterLink>
              <FooterLink to="/categories">Categories</FooterLink>
              <FooterLink to="/dashboard">Dashboard</FooterLink>
              <FooterLink to="/">Pricing</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-black text-white mb-8 uppercase tracking-[0.3em] text-[10px]">Company</h4>
            <ul className="space-y-4">
              <FooterLink to="/">About Us</FooterLink>
              <FooterLink to="/">Careers</FooterLink>
              <FooterLink to="/">Blog</FooterLink>
              <FooterLink to="/">Contact</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-display font-black text-white mb-8 uppercase tracking-[0.3em] text-[10px]">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-6 font-medium">Get the latest franchise opportunities delivered to your inbox.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-600 p-2.5 rounded-xl hover:bg-primary-500 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
              © {new Date().getFullYear()} Business For All.
            </p>
            <div className="flex gap-6">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Terms</span>
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Cookies</span>
            </div>
          </div>
          <div className="flex gap-8">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors flex items-center gap-2">
              <Globe className="w-3 h-3" />
              English (US)
            </span>
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest hover:text-white cursor-pointer transition-colors">USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-slate-400 text-sm font-bold hover:text-primary-400 transition-colors">
        {children}
      </Link>
    </li>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all">
      {icon}
    </a>
  );
}
