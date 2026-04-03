import React, { useState } from 'react';

function Careers() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleResumeSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };
  return (
    <main className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-secondary font-bold tracking-widest uppercase text-xs">Join the Architecture</span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface leading-[1.1]">
              Build Your <span className="text-secondary">Legacy</span> in Code.
            </h1>
            <p className="text-lg text-primary max-w-lg leading-relaxed">
              We connect elite IT talent with structural opportunities. We don't just fill roles; we architect careers. Explore our current openings below.
            </p>
          </div>
          <div className="relative h-[400px] bg-surface-container-low overflow-hidden rounded-md">
            <img className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-700" alt="high-end architectural office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPe-5ems1vQ6Fp4b6jcipuytXPkPzoVtCe5rabkI7kZZ9cL-KfMcEYC5AbwhVNQ40yAWxXR8trmIjpKpuNbmr6lXLglQHBchEZ98JmVxKwChTn6QSPR5oH6mzIO8Yep8IF-TGmWl4vnnrVfI5XJ_ZlJEOQbaWHamMHvRDcxYYvQ4AF093wj9ZkSBja3DZ2VTkJJdyC2f6pGr44uzC0WkxfMl-qlDL870U0v6bg8KEpxF2obBTi2G5H6L7WXec0SarSMYqHyTHqdXUi" />
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-surface-container-low p-1 rounded-md">
          <div className="bg-surface-container-lowest shadow-sm flex flex-col md:flex-row items-stretch rounded-md overflow-hidden">
            <div className="flex-grow flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-outline-variant/15">
              <span className="material-symbols-outlined text-primary mr-3">search</span>
              <input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline font-medium outline-none" placeholder="Search for job titles or skills..." type="text" />
            </div>
            <div className="flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-outline-variant/15 min-w-[200px]">
              <span className="material-symbols-outlined text-primary mr-3">map</span>
              <select className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-medium outline-none cursor-pointer">
                <option>All Locations</option>
                <option>Remote</option>
                <option>New York, NY</option>
                <option>Austin, TX</option>
                <option>London, UK</option>
              </select>
            </div>
            <button className="bg-on-surface text-surface py-4 px-10 font-bold hover:bg-secondary transition-colors duration-300">
              Find Opportunities
            </button>
          </div>
        </div>
        {/* Fast Filters */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button className="px-5 py-2 bg-secondary text-on-secondary font-medium text-sm rounded-full">All Roles</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant hover:bg-secondary-container transition-colors font-medium text-sm rounded-full">React</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant hover:bg-secondary-container transition-colors font-medium text-sm rounded-full">Node.js</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant hover:bg-secondary-container transition-colors font-medium text-sm rounded-full">DevOps</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant hover:bg-secondary-container transition-colors font-medium text-sm rounded-full">Python</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface-variant hover:bg-secondary-container transition-colors font-medium text-sm rounded-full">Cloud Architecture</button>
        </div>
      </section>

      {/* Talent Grid (Jobs) */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>developer_mode_tv</span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-sm">Remote</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">Senior React Architect</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> New York / Remote
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Lead the front-end architecture for a Fortune 500 financial platform. Mastery of React, Next.js, and TypeScript required.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
          {/* Card 2 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>settings_input_component</span>
              <span className="px-3 py-1 bg-surface-variant text-on-surface-variant text-[10px] font-bold uppercase tracking-widest rounded-sm">On-Site</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">DevOps Engineer</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> Austin, TX
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Scale infrastructure using Kubernetes and Terraform. Focus on high-availability and security protocols.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
          {/* Card 3 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>database</span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-sm">Hybrid</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">Node.js Backend Lead</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> Remote / London
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Architect scalable microservices for a global logistics startup. Deep knowledge of Node.js and AWS is essential.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
          {/* Card 4 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>security</span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-sm">Remote</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">Cybersecurity Analyst</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> Remote
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Monitor and mitigate threats for a health-tech enterprise. SIEM experience and CISSP preferred.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
          {/* Card 5 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>robot_2</span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-sm">Remote</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">Machine Learning Eng.</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> Remote
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Deploy large language models to production environments. Experience with PyTorch and CUDA required.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
          {/* Card 6 */}
          <div className="group flex flex-col bg-surface-container-low transition-all duration-300 rounded-md overflow-hidden hover:shadow-xl">
            <div className="bg-surface-container-highest p-8 h-32 flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>cloud</span>
              <span className="px-3 py-1 bg-surface-variant text-on-surface-variant text-[10px] font-bold uppercase tracking-widest rounded-sm">On-Site</span>
            </div>
            <div className="bg-surface-container-lowest p-8 flex-grow flex flex-col border border-t-0 border-outline-variant/20 rounded-b-md">
              <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-secondary transition-colors cursor-pointer">Cloud Solutions Architect</h3>
              <div className="flex items-center text-primary text-sm mb-6">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span> San Francisco, CA
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-grow">
                Design enterprise-wide cloud strategies for complex migration projects. AWS/Azure expert preferred.
              </p>
              <button className="w-full bg-secondary text-on-secondary py-3 font-bold text-sm tracking-tight hover:opacity-90 transition-all rounded-sm">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Resume Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-on-background text-surface p-12 md:p-20 relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[300px] absolute -right-20 -top-20">architecture</span>
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Don't see the right fit?</h2>
              <p className="text-surface-container-highest text-lg mb-8 leading-relaxed">
                Submit your architectural blueprint. Our talent advisors actively scan our general pool for bespoke matches before roles even go public.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 relative">
                <button onClick={handleResumeSubmit} disabled={isSubmitting || isSuccess} className="bg-secondary text-on-secondary px-8 py-4 font-bold transition-all hover:-translate-y-1 rounded-sm disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed min-w-[220px] flex items-center justify-center gap-2 shadow-lg shadow-secondary/20">
                  {isSubmitting ? (
                    <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Sending...</>
                  ) : isSuccess ? (
                    <><span className="material-symbols-outlined">check_circle</span> Received!</>
                  ) : (
                    "Submit Your Resume"
                  )}
                </button>
                <button className="border border-outline-variant/30 text-surface px-8 py-4 font-bold hover:bg-surface/10 transition-all rounded-sm">
                  Talk to an Advisor
                </button>
              </div>
            </div>
            <div className="bg-surface-container-low/5 backdrop-blur-sm p-8 border border-outline-variant/10 rounded-md">
              <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-6">Why JP IT Staffing?</h4>
              <ul className="space-y-4 text-surface-container-highest">
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary mr-3 mt-1">check_circle</span>
                  <span>Direct placement with industry leaders.</span>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary mr-3 mt-1">check_circle</span>
                  <span>Niche focus on structural engineering &amp; dev.</span>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined text-secondary mr-3 mt-1">check_circle</span>
                  <span>High-integrity salary negotiations.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Careers;
