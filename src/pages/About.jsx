import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section: Editorial Precision */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">OUR PHILOSOPHY</span>
            <h1 className="font-headline text-6xl md:text-7xl font-extrabold text-editorial text-secondary leading-[1.1] mb-8">
              The Digital <br/><span className="text-primary">Architects</span> of Talent.
            </h1>
            <p className="text-on-surface-variant text-xl leading-relaxed max-w-lg mb-10">
              We don't just fill seats. We engineer high-performance teams that drive technical evolution for global leaders.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative z-10 translate-x-4 -translate-y-4">
              <img alt="Modern Office" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAZ1M2GFUQgtGP_HyU05Q4M4frDaeAwkPqE_sae_ZGIt2NNias_Z-cheACCQSCO765td4Sn7FNrqmuUxFXrxQZFqMj7OphVqx-atwXh_vMY3HKfj75osYTJ0MXMDm0mPTsQ6PPoSWQhSzAC1QaCKNYypEDhGdi2y1n8kKVtPWOAHP86VmDM4F5GeQcgYInSVZa1S4CiJVXFOyX8aNY5oCJmMZ29v4IhRS6MFZfJF178fspz7_GjPiw4a5ktxpLFBEIRF2vrElbH30B" />
            </div>
            <div className="absolute inset-0 border-2 border-primary/20 translate-x-12 translate-y-12 rounded-xl -z-10"></div>
          </div>
        </div>
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[120px] rounded-full -z-10"></div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card */}
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-outline-variant/30">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4 text-secondary">Our Mission</h3>
              <p className="text-on-surface-variant leading-relaxed">To accelerate global innovation by connecting world-class enterprises with the top 1% of specialized IT talent across continents.</p>
            </div>
            {/* Vision Card */}
            <div className="bg-primary p-10 rounded-xl shadow-xl text-white">
              <div className="w-12 h-12 bg-white/20 text-white rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined">visibility</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Our Vision</h3>
              <p className="opacity-90 leading-relaxed">To become the gold standard for strategic staffing, where human intelligence and architectural precision converge to build the future of technology.</p>
            </div>
            {/* Values Card */}
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-outline-variant/30">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-8">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4 text-secondary">Core Values</h3>
              <p className="text-on-surface-variant leading-relaxed">Integrity, Technical Depth, and Human Centricity. We operate with a transparency that earns the trust of Fortune 500 partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Journey: Vertical Timeline */}
      <section className="py-32 bg-surface">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-extrabold text-editorial text-secondary mb-4">Our Evolution</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-outline-variant"></div>
            {/* Milestone 2021 */}
            <div className="relative flex items-center justify-between mb-24 w-full">
              <div className="w-5/12 text-right pr-12">
                <span className="text-4xl font-headline font-black text-primary/20 block mb-2">2021</span>
                <h4 className="font-headline text-xl font-bold mb-2 text-secondary">The Foundation</h4>
                <p className="text-on-surface-variant text-sm">JP IT Staffing was born from a vision to disrupt traditional recruitment models with a specialized architectural approach.</p>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-8 ring-primary/10"></div>
              <div className="w-5/12 pl-12">
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <img alt="Office Launch" className="rounded-md w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdHBV5PtrRmxtCJ0Rdjxx17J8mAsJJ12HIYEmeYw5I7w972Gc90Y9Ncz5VuqYCTA2Zr4ASIuu_Z-zbQT9Q1d0gU-YtkFyRRopuM_MU7cvir5ELlV6fN-B0kSbwB_JwHzIsg0VeVdWXNg9RsjhBmilshT2AlhhmHLeXQ4Yu20_0hbs7_hwloVwXtOgUMX2QEOvC5_rSzxR5rt7OJruOaWh___lUffNXkguHaI1Et1imMCXO9v_9RuIgKy1zNc8RX_6qoF2I9C0dnJ3W" />
                </div>
              </div>
            </div>
            {/* Milestone 2023 */}
            <div className="relative flex items-center justify-between mb-24 w-full flex-row-reverse">
              <div className="w-5/12 text-left pl-12">
                <span className="text-4xl font-headline font-black text-primary/20 block mb-2">2023</span>
                <h4 className="font-headline text-xl font-bold mb-2 text-secondary">U.S. Market Expansion</h4>
                <p className="text-on-surface-variant text-sm">Establishing our headquarters in the USA to serve the world's most innovative tech hubs from Silicon Valley to New York.</p>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-8 ring-primary/10"></div>
              <div className="w-5/12 pr-12">
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <img alt="Tech Innovation" className="rounded-md w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaBthXQtjULNXrZNXLvLYhdOtqWtpoXNt_RyLEABZbWLbYy_qY6hnHGZJeLVW5hpPWT-F0RNMVcmetm50Av16wT-QSRR-6ecRBMlnrvJKap8JXc_EXuw-wYkiCUWu7CosrER6yKrnmGFw5lscU9tGLI9BQKPJD_dVnQbs7R9FaJsPRNcrmMRHlaI-oGTu-PrCTmxdvxO6OqzS9DmuM2tD881c64YEUMkATLezoCCEWZI-lbhOlU4ZWPdQTjRWeSlLlg33vQcURELaF" />
                </div>
              </div>
            </div>
            {/* Milestone 2025 */}
            <div className="relative flex items-center justify-between w-full">
              <div className="w-5/12 text-right pr-12">
                <span className="text-4xl font-headline font-black text-primary/20 block mb-2">2025</span>
                <h4 className="font-headline text-xl font-bold mb-2 text-secondary">India Strategic Hub</h4>
                <p className="text-on-surface-variant text-sm">Expanding our delivery centers in India to leverage the world's largest pool of elite engineering talent.</p>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-8 ring-primary/10"></div>
              <div className="w-5/12 pl-12">
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <img alt="Global Network" className="rounded-md w-full grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5-QuSAoNQnPlYjj8diykffDLGBvrgeeOfZ8ci6z0CUKwf5Gr711HNYYKcGtGsXhwEFiu3YoNXOFQ6SlaEVB_vQdX6wBADeOmpfhBnGP8Ky_LKnD0j2Ugw8Bh-5mdhvk6As90BH0OISKWyaw3Elk_4cRKKWHDl2q-To_ZudM2UEWemGIj0QbT6FKESNmDNebi0PSoCx0EaN6jJuZN7vWm5V4HUkNtbqBWpBbZXBKZiXQU9NjU2A19gfnOlhoIKmcV_6igHG7qWDprO" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section: Bento */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2 bg-[#1A1A1B] p-12 rounded-xl text-white flex flex-col justify-end min-h-[300px]">
            <h2 className="font-headline text-4xl font-bold mb-4">Precision in <br/>Numbers</h2>
            <p className="opacity-80">Our growth is a testament to the success of our clients and the brilliance of our candidates.</p>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center justify-center text-center border border-outline-variant/30">
            <span className="text-5xl font-headline font-black text-primary mb-2">500+</span>
            <span className="text-on-surface-variant font-medium">Global Placements</span>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center justify-center text-center border border-outline-variant/30">
            <span className="text-5xl font-headline font-black text-primary mb-2">98%</span>
            <span className="text-on-surface-variant font-medium">Retention Rate</span>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center justify-center text-center border border-outline-variant/30">
            <span className="text-5xl font-headline font-black text-primary mb-2">15+</span>
            <span className="text-on-surface-variant font-medium">Tech Verticals</span>
          </div>
          <div className="lg:col-span-3 bg-surface-container-lowest p-12 rounded-xl border border-outline-variant/30 flex items-center justify-between">
            <div>
              <h4 className="font-headline text-2xl font-bold mb-2 text-secondary">Ready to architect your team?</h4>
              <p className="text-on-surface-variant">Connect with our consultants to find your next elite hire.</p>
            </div>
            <button onClick={() => navigate('/contact')} className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:shadow-lg transition-all active:scale-95">Let's Talk</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
