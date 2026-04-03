import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10 opacity-50"></div>
      <div className="absolute bottom-0 left-10 w-px h-64 bg-secondary/20 -z-10"></div>
      <div className="absolute top-20 right-20 w-32 h-px bg-primary/20 -z-10"></div>
      <div className="relative mb-12">
        <div className="flex items-baseline gap-2 select-none">
          <span className="text-[12rem] md:text-[18rem] font-extrabold leading-none tracking-tighter text-primary">4</span>
          <span className="text-[12rem] md:text-[18rem] font-extrabold leading-none tracking-tighter text-stroke" style={{WebkitTextStroke: '1px #006c49', color: 'transparent'}}>0</span>
          <span className="text-[12rem] md:text-[18rem] font-extrabold leading-none tracking-tighter text-secondary">4</span>
        </div>
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/40 backdrop-blur-xl px-8 py-3 rounded shadow-sm whitespace-nowrap">
          <span className="text-secondary font-bold tracking-widest uppercase text-xs">Error Code: System.Architecture.NotFound</span>
        </div>
      </div>
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-on-surface tracking-tight leading-tight">
            Lost in the Architecture? <br/>
            <span className="text-primary/60 font-light italic">This page doesn't exist.</span>
          </h1>
          <p className="text-lg text-primary max-w-lg mx-auto font-light leading-relaxed">
            The talent endpoint you are looking for has moved or been deconstructed. Let's redirect you to the right foundation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto pt-6">
          <Link className="group flex items-center justify-center gap-3 bg-secondary hover:bg-on-secondary-container text-on-secondary px-8 py-4 rounded-sm transition-all duration-300 shadow-sm" to="/">
            <span className="material-symbols-outlined text-xl">home</span>
            <span className="font-bold tracking-tight uppercase text-sm">Home page</span>
          </Link>
          <Link className="group flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high text-on-surface px-8 py-4 rounded-sm transition-all duration-300" to="/solutions">
            <span className="material-symbols-outlined text-xl">account_tree</span>
            <span className="font-bold tracking-tight uppercase text-sm">Solutions</span>
          </Link>
        </div>
        <div className="pt-12">
          <p className="text-xs font-bold text-primary/40 uppercase tracking-[0.2em] mb-6">Explore Foundations</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <Link className="text-sm font-semibold text-primary hover:text-secondary transition-colors uppercase tracking-tight" to="/careers">Careers</Link>
            <Link className="text-sm font-semibold text-primary hover:text-secondary transition-colors uppercase tracking-tight" to="/insights">Insights</Link>
            <Link className="text-sm font-semibold text-primary hover:text-secondary transition-colors uppercase tracking-tight" to="/contact">Contact</Link>
            <Link className="text-sm font-semibold text-primary hover:text-secondary transition-colors uppercase tracking-tight" to="/legal">Privacy</Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 flex flex-col items-center gap-2">
        <div className="w-8 h-8 flex items-center justify-center bg-secondary text-on-secondary rounded-sm">
          <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>architecture</span>
        </div>
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-on-background/30">JP IT Staffing</span>
      </div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-20 opacity-5 select-none pointer-events-none hidden lg:block">
        <div className="grid grid-cols-3 gap-8 p-12">
          <div className="w-64 h-80 bg-primary"></div>
          <div className="w-64 h-80 bg-secondary"></div>
          <div className="w-64 h-80 bg-primary"></div>
          <div className="w-64 h-80 bg-secondary"></div>
          <div className="w-64 h-80 bg-primary"></div>
          <div className="w-64 h-80 bg-secondary"></div>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
