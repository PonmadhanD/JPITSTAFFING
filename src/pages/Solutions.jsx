import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Solutions() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('IT Solutions');

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    alert("Request received! A solutions architect will contact you shortly.");
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };
  return (
    <>
      <section className="relative py-24 overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="inline-block py-1 px-3 rounded-sm bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-widest mb-6">Our Expertise</span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tight text-deep-charcoal mb-6 leading-[1.1]">
              Architecting <span className="text-primary">Innovation</span> through Talent.
            </h1>
            <p className="text-lg text-on-surface-variant mb-10 max-w-lg leading-relaxed">
              We deliver end-to-end technology solutions and elite staffing strategies designed to scale your business in the digital-first economy.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={scrollToServices} className="bg-primary text-on-primary px-8 py-4 rounded-sm font-bold shadow-lg transition-transform hover:scale-105">Explore Services</button>
              <button onClick={() => navigate('/clients')} className="border border-primary text-primary px-8 py-4 rounded-sm font-bold hover:bg-surface-container-high transition-colors">View Case Studies</button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="rounded-lg overflow-hidden shadow-2xl relative z-10 aspect-video lg:aspect-square">
                <img alt="Collaborative Tech Environment" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf_jmpUsDkBJIep79wMxF1tsRK0QhTzOwmI0Ojk7ep_P1k2NeokBlAsh35btDienOM33snMApYD31c7-RfswUQqaree1Ym77OaKm9wwvp07Oy_eZy-ToYwBjGZ-yHbN-WHlowivqGlYvnRVszj1yZafrqrMnqVX9A1FAo79rXKd7FkUQio6MfYA0TuKfOHSg1IRKfVwKM5KBU3aHoq9YFXJBUUnQpvYwgEhzDff8PzebEOg8UQfKpQwcGuM_UPTxSM3BxCuY7ObdAG" />
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Tabs Section */}
      <section id="services" className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-headline font-bold mb-4 text-deep-charcoal">Strategic Solutions</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Tailored approaches for development, growth, and human capital.</p>
          </div>
          {/* Custom Tab Navigation */}
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-12">
            <button onClick={() => setActiveTab('IT Solutions')} className={`px-8 py-4 rounded-sm font-bold transition-all shadow-md ${activeTab === 'IT Solutions' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'}`}>IT Solutions</button>
            <button onClick={() => setActiveTab('Digital Marketing')} className={`px-8 py-4 rounded-sm font-bold transition-all shadow-md ${activeTab === 'Digital Marketing' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'}`}>Digital Marketing</button>
            <button onClick={() => setActiveTab('Staffing Services')} className={`px-8 py-4 rounded-sm font-bold transition-all shadow-md ${activeTab === 'Staffing Services' ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'}`}>Staffing Services</button>
          </div>
          {/* Bento Grid Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]" key={activeTab}>
            <div className="md:col-span-8 bg-surface-container-lowest p-8 md:p-12 rounded-lg border-outline-variant/20 border hover:shadow-xl transition-shadow group">
              <div className="flex flex-col h-full">
                <span className="material-symbols-outlined text-4xl text-primary mb-6">code</span>
                <h3 className="text-3xl font-headline font-bold mb-4 text-deep-charcoal">Custom Software Development</h3>
                <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">Building scalable, resilient architectures for the next generation of enterprises. From legacy modernization to cloud-native applications.</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-semibold">React/Next.js</span>
                  <span className="px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-semibold">Python/Django</span>
                  <span className="px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-semibold">Microservices</span>
                </div>
              </div>
            </div>
            {/* Cloud card */}
            <div className="md:col-span-4 bg-primary text-on-primary p-8 rounded-lg flex flex-col justify-between overflow-hidden relative">
              <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12">
                <span className="material-symbols-outlined text-[120px]">cloud</span>
              </div>
              <div>
                <span className="material-symbols-outlined text-4xl mb-6">cloud_queue</span>
                <h3 className="text-2xl font-headline font-bold mb-3">Cloud Solutions</h3>
                <p className="opacity-90">Secure, high-availability infrastructure migrations and management for AWS, Azure, and GCP.</p>
              </div>
              <Link to="/contact" className="mt-8 font-bold flex items-center gap-2 group">
                Learn more 
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
            </div>
            {/* DevOps card */}
            <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-lg border-outline-variant/20 border">
              <span className="material-symbols-outlined text-4xl text-primary mb-6">settings_suggest</span>
              <h3 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">DevOps &amp; Automation</h3>
              <p className="text-on-surface-variant">Streamlining CI/CD pipelines to accelerate your release cycles without sacrificing stability.</p>
            </div>
            {/* Security card */}
            <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-lg border-outline-variant/20 border">
              <span className="material-symbols-outlined text-4xl text-primary mb-6">encrypted</span>
              <h3 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Cybersecurity</h3>
              <p className="text-on-surface-variant">End-to-end security auditing, threat detection, and mitigation strategies for digital assets.</p>
            </div>
            {/* App card */}
            <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-lg border-outline-variant/20 border">
              <span className="material-symbols-outlined text-4xl text-primary mb-6">smartphone</span>
              <h3 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Mobile Platforms</h3>
              <p className="text-on-surface-variant">Developing seamless native and cross-platform mobile experiences for iOS and Android.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-headline font-bold mb-4 text-deep-charcoal">Our Methodology</h2>
            <p className="text-on-surface-variant">A precise, 4-step framework for guaranteed success.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-[50%] left-0 w-full h-0.5 bg-outline-variant/30 -translate-y-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="relative group">
                <div className="w-16 h-16 bg-surface-container-lowest shadow-md rounded-full flex items-center justify-center mb-8 mx-auto lg:mx-0 relative z-10 border-4 border-background">
                  <span className="text-primary font-bold text-xl">01</span>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Discovery</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">Deep dive into your business requirements, technical debt, and long-term vision to define core objectives.</p>
                </div>
              </div>
              <div className="relative group">
                <div className="w-16 h-16 bg-surface-container-lowest shadow-md rounded-full flex items-center justify-center mb-8 mx-auto lg:mx-0 relative z-10 border-4 border-background">
                  <span className="text-primary font-bold text-xl">02</span>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Matching</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">Our AI-driven talent engine identifies the perfect cultural and technical fit for your project or team roster.</p>
                </div>
              </div>
              <div className="relative group">
                <div className="w-16 h-16 bg-primary text-on-primary shadow-lg shadow-primary/20 rounded-full flex items-center justify-center mb-8 mx-auto lg:mx-0 relative z-10 border-4 border-background">
                  <span className="font-bold text-xl text-white">03</span>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Execution</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">Agile development cycles and seamless onboarding ensure high-velocity delivery from day one.</p>
                </div>
              </div>
              <div className="relative group">
                <div className="w-16 h-16 bg-surface-container-lowest shadow-md rounded-full flex items-center justify-center mb-8 mx-auto lg:mx-0 relative z-10 border-4 border-background">
                  <span className="text-primary font-bold text-xl">04</span>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl font-headline font-bold mb-3 text-deep-charcoal">Support</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">Continuous optimization, maintenance, and performance monitoring to sustain technological excellence.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Lead Form Section */}
      <section className="py-24 bg-deep-charcoal">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-16 emerald-gradient text-on-primary flex flex-col justify-center">
              <h2 className="text-4xl font-headline font-extrabold mb-6">Ready to scale your technical capabilities?</h2>
              <p className="text-xl opacity-90 mb-10 leading-relaxed">Consult with our solutions architects to build your customized roadmap. We respond to all inquiries within 12 business hours.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined bg-white/10 p-3 rounded-full">check_circle</span>
                  <span className="font-medium">No-obligation project assessment</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined bg-white/10 p-3 rounded-full">check_circle</span>
                  <span className="font-medium">Direct access to lead consultants</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined bg-white/10 p-3 rounded-full">check_circle</span>
                  <span className="font-medium">Customized staffing &amp; dev proposals</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 p-12 lg:p-16">
              <form className="space-y-6" onSubmit={handleLeadSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant">Full Name</label>
                    <input className="w-full bg-surface-container-low border-transparent rounded-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all p-4 outline-none" placeholder="John Doe" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface-variant">Work Email</label>
                    <input className="w-full bg-surface-container-low border-transparent rounded-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all p-4 outline-none" placeholder="john@company.com" type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Service Interested</label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-surface-container-low border-transparent rounded-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all p-4 outline-none cursor-pointer" defaultValue="">
                      <option disabled value="">Select a Service</option>
                      <option value="software">Software Development</option>
                      <option value="cloud">Cloud &amp; DevOps</option>
                      <option value="marketing">Digital Marketing</option>
                      <option value="staffing">Staffing &amp; Augmentation</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">expand_more</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant">Project Details</label>
                  <textarea className="w-full bg-surface-container-low border-transparent rounded-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all p-4 outline-none resize-none" placeholder="Tell us about your goals..." rows="4"></textarea>
                </div>
                <button className="w-full bg-primary text-on-primary font-bold py-4 rounded-sm transition-all hover:scale-[1.02] shadow-lg shadow-primary/20">Send Request</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Solutions;
