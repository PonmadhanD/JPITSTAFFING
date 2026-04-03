import React from 'react';
import { useNavigate } from 'react-router-dom';

function Clients() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Our Impact</span>
            <h1 className="text-6xl font-extrabold tracking-tighter text-[#1A1A1B] mt-4 mb-6 leading-[1.1]">Architecting Success for Global Leaders.</h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">We connect visionary companies with elite technical talent. Discover how our strategic staffing solutions have transformed infrastructure and accelerated innovation for our partners.</p>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="relative bg-surface-container-low p-8 rounded-[0.25rem] aspect-square flex items-center justify-center">
              <img className="rounded-[0.25rem] shadow-2xl object-cover w-full h-full" alt="Modern professional office collaboration scene" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsLZOPa3VfxaXBbbcRpGoa1JaagZPBJTgyW3ZIftF8O-9M57ie08e-GObge1-z_XboVbneEsIIG1WiTUGqMcYXuIxFrMnvCl-Osth6CuL3NzkEHC43sr6TgAAAmjId0erN9OY7Z2WP4EDKznGJhURkoNKxbXEb-nD3JWKcvCMHYATDQjFX5t_Mnqnld-SsiUYx6toIXtcGM1qCMDCPEKUmeuzvsoGo1dMeUwlLf2BLNfNXQ0ea7fC4QF5uvu4b9F5kPxwihtapiPWl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="bg-surface-container py-16 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-surface-container-lowest rounded-[0.25rem] shadow-sm border border-outline-variant/30">
              <div className="text-4xl font-extrabold text-primary mb-2">100+</div>
              <div className="text-on-surface-variant font-medium text-sm">Active Clients</div>
            </div>
            <div className="text-center p-6 bg-surface-container-lowest rounded-[0.25rem] shadow-sm border border-outline-variant/30">
              <div className="text-4xl font-extrabold text-primary mb-2">500+</div>
              <div className="text-on-surface-variant font-medium text-sm">Projects Completed</div>
            </div>
            <div className="text-center p-6 bg-surface-container-lowest rounded-[0.25rem] shadow-sm border border-outline-variant/30">
              <div className="text-4xl font-extrabold text-primary mb-2">98%</div>
              <div className="text-on-surface-variant font-medium text-sm">Client Retention</div>
            </div>
            <div className="text-center p-6 bg-surface-container-lowest rounded-[0.25rem] shadow-sm border border-outline-variant/30">
              <div className="text-4xl font-extrabold text-primary mb-2">15k+</div>
              <div className="text-on-surface-variant font-medium text-sm">Talent Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Bento Grid */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-black tracking-tight mb-4 text-[#1A1A1B]">Strategic Case Studies</h2>
          <div className="h-1 w-20 bg-primary"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large Case Study 1 */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-[0.25rem] p-10 flex flex-col justify-between shadow-sm border border-outline-variant/30">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-[0.25rem] text-xs font-bold uppercase tracking-wider">Cloud Infrastructure</span>
                <span className="text-on-surface-variant/70 text-sm font-medium">FinTech Corp</span>
              </div>
              <h3 className="text-3xl font-black mb-6 text-[#1A1A1B]">Scaling Legacy Architecture for Real-time Transaction Processing</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-primary font-bold text-xs uppercase mb-2">The Problem</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">System latency peaks during high-volume trading hours causing 15% drop in transaction success.</p>
                </div>
                <div>
                  <h4 className="text-primary font-bold text-xs uppercase mb-2">Our Solution</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">Deployed 12 Senior DevOps engineers to architect a serverless microservices framework on AWS.</p>
                </div>
                <div>
                  <h4 className="text-primary font-bold text-xs uppercase mb-2">The Result</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed font-bold text-on-surface">99.99% Uptime and 40% reduction in infrastructure operational costs annually.</p>
                </div>
              </div>
            </div>
            <button onClick={() => navigate('/contact')} className="mt-8 self-start text-primary font-bold flex items-center gap-2 group">
              Read Full Case Study 
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          {/* Small Case Study 2 */}
          <div className="md:col-span-4 bg-surface-container rounded-[0.25rem] p-8 flex flex-col shadow-sm border border-outline-variant/20">
            <div className="mb-6">
              <img className="rounded-[0.25rem] h-32 w-full object-cover mb-6" alt="Abstract data visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQHqQrfXf2GPu0dxnvKwQx3FibR90K5LAbozeWG6G6odn0sNki6rswvuaiAhayVspRcvu56zu1emCzpjn0EaGVKH4ewSI1hSt1Kz5oGogN0ChpfNffEHp3mbXunu0Gwx2a7RKGZfIs4KodXIUUu9ZDSI8n2DeZShZnGHxJiwJKamxOG8Y4m063LNhAFaNPH1jXoSZ5K5y218EQVN976MshH7Cv_KS_-NY1BzdRAjOMUXD4JnRRTaeo4j4Kibg__yd7UTtXpfkOWdmR" />
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-[0.25rem] text-[10px] font-bold uppercase tracking-wider">Data Science</span>
              <h3 className="text-xl font-bold mt-4 leading-tight text-[#1A1A1B]">HealthTech AI Diagnostic Tool Deployment</h3>
            </div>
            <div className="space-y-4 flex-grow">
              <div>
                <span className="text-xs font-bold text-primary block">Impact</span>
                <p className="text-sm text-on-surface-variant">Reduced diagnosis time by 60% through expert ML placement.</p>
              </div>
            </div>
            <button onClick={() => navigate('/contact')} className="mt-6 text-on-surface font-semibold text-sm flex items-center gap-2 border-b border-primary/20 w-fit">View Stats</button>
          </div>
          {/* Small Case Study 3 */}
          <div className="md:col-span-4 bg-surface-container rounded-[0.25rem] p-8 flex flex-col shadow-sm border border-outline-variant/20">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-[0.25rem] text-[10px] font-bold uppercase tracking-wider w-fit">Cybersecurity</span>
            <h3 className="text-xl font-bold mt-4 mb-4 leading-tight text-[#1A1A1B]">Security Audit &amp; Zero Trust Implementation</h3>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-lowest rounded-[0.25rem] border border-outline-variant/30">
                <span className="text-xs font-bold block text-error mb-1">Before</span>
                <p className="text-xs text-on-surface-variant italic">Fragmented perimeter security with multiple vulnerabilities.</p>
              </div>
              <div className="p-4 bg-surface-container-lowest rounded-[0.25rem] border border-outline-variant/30">
                <span className="text-xs font-bold block text-primary mb-1">After</span>
                <p className="text-xs text-on-surface-variant">Unified Zero Trust architecture with real-time threat monitoring.</p>
              </div>
            </div>
            <button onClick={() => navigate('/contact')} className="mt-6 text-on-surface font-semibold text-sm flex items-center gap-2 border-b border-primary/20 w-fit">Tech Stack</button>
          </div>
          {/* Large Case Study 4 */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-[0.25rem] p-10 flex flex-col lg:flex-row gap-10 shadow-sm border border-outline-variant/30">
            <div className="lg:w-1/2">
              <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">E-Commerce Giant</span>
              <h3 className="text-3xl font-black mb-4 tracking-tight text-[#1A1A1B]">Rapid Engineering Team Scaling for Global Expansion</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">When a global retailer needed to enter 12 new markets in 6 months, they turned to us for an elite engineering squad.</p>
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-[0.25rem] text-[10px] font-medium">React Native</span>
                <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-[0.25rem] text-[10px] font-medium">Go</span>
                <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-[0.25rem] text-[10px] font-medium">Kubernetes</span>
              </div>
            </div>
            <div className="lg:w-1/2 flex flex-col justify-center space-y-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">groups</span>
                <div>
                  <p className="text-2xl font-black text-[#1A1A1B]">45 Experts</p>
                  <p className="text-xs text-on-surface-variant">Placed within 45 days</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">rocket_launch</span>
                <div>
                  <p className="text-2xl font-black text-[#1A1A1B]">30% Faster</p>
                  <p className="text-xs text-on-surface-variant">Product time-to-market</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">trending_up</span>
                <div>
                  <p className="text-2xl font-black text-[#1A1A1B]">$12M Rev</p>
                  <p className="text-xs text-on-surface-variant">Attributed to new features</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logo Marquee Section */}
      <section className="py-20 border-t border-outline-variant/30">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-on-surface-variant/50 mb-12">Trusted by the industry's finest</p>
          <div className="flex flex-wrap justify-center items-center gap-16 grayscale opacity-40">
            <span className="text-2xl font-black italic tracking-tighter text-[#1A1A1B]">TECHFLOW</span>
            <span className="text-2xl font-serif font-bold text-[#1A1A1B]">NexGen</span>
            <span className="text-2xl font-mono text-[#1A1A1B]">CODEBASE_</span>
            <span className="text-2xl font-bold tracking-widest text-[#1A1A1B]">AETHER</span>
            <span className="text-2xl font-black text-[#1A1A1B]">SOLARIS</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="bg-[#1A1A1B] rounded-[0.25rem] p-16 relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, #10B981 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
          <h2 className="text-4xl font-black text-white mb-6 relative z-10">Ready to build your dream team?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto relative z-10">Partner with the architects of digital excellence. Let's discuss your next project and find the talent that fits your vision.</p>
          <div className="flex justify-center gap-4 relative z-10">
            <button onClick={() => navigate('/contact')} className="bg-[#10B981] text-white px-8 py-4 rounded-[0.25rem] font-bold hover:bg-[#10B981]/90 transition-colors shadow-lg">Schedule Strategy Call</button>
            <button onClick={() => navigate('/solutions')} className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-[0.25rem] font-bold hover:bg-white/10 transition-colors">View All Services</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Clients;
