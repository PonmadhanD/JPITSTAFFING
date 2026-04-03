import React, { useState } from 'react';

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulating API dispatch. Replace with your Formspree/EmailJS fetch.
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      e.target.reset();
      setTimeout(() => setIsSuccess(false), 6000);
    }, 2000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-primary uppercase bg-primary-container rounded-full">
              Connect with us
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold font-headline tracking-tighter text-on-surface mb-8 leading-[0.9]">
              Design Your <br/>
              <span className="text-primary italic">Digital Future.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Whether you are scaling an engineering team or seeking your next architectural challenge, JP IT Staffing provides the precision and elite network you require.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl rotate-3 transform translate-x-4">
              <img alt="modern minimalist office interior" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4fXwMjN45gXP1QYk8IwejLSY5FlKfdLSMT-K0Cq9OUTCaRzPb6qITwaPSG-bkxbRc4YEqXoTUpB6GPRS4_u-rFZ_rTeEPoH2i53hJj4LqtzpRNZjyINfklTjQcrPzDgBpuF8ikkzGwQO06L1EGDkPU7NocELuvyBcV7Je6YE6XdHIqb8MMBrNkthnv5dMAfyJ0m1njbeEYWVURmpRX2bNVgtntMwgpLQO0diEV8LR0WHnqI6i-7BRwsemyzJywGRGmhA08zwu1Srm" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Contact Cards Bento Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone Card */}
            <div className="group p-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">call</span>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Call Us</h3>
              <p className="text-on-surface-variant mb-4 text-sm font-medium">Direct line for urgent staffing needs.</p>
              <a className="text-lg font-bold text-primary hover:underline" href="tel:+13075550123">+1 (307) 555-0123</a>
            </div>
            {/* Email Card */}
            <div className="group p-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Email Us</h3>
              <p className="text-on-surface-variant mb-4 text-sm font-medium">General inquiries and partnerships.</p>
              <a className="text-lg font-bold text-primary hover:underline" href="mailto:solutions@jpitstaffing.com">solutions@jpitstaffing.com</a>
            </div>
            {/* Social Card */}
            <div className="group p-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">share</span>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Network</h3>
              <p className="text-on-surface-variant mb-4 text-sm font-medium">Follow our tech updates.</p>
              <div className="flex space-x-4">
                <a className="text-on-surface-variant font-semibold hover:text-primary transition-colors" href="#">LinkedIn</a>
                <a className="text-on-surface-variant font-semibold hover:text-primary transition-colors" href="#">Twitter</a>
                <a className="text-on-surface-variant font-semibold hover:text-primary transition-colors" href="#">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-10 md:p-16 rounded-2xl shadow-xl shadow-secondary/5">
              <h2 className="text-4xl font-bold font-headline mb-4 text-secondary">Drop us a line</h2>
              <p className="text-on-surface-variant mb-12">Required fields are marked with an asterisk (*)</p>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary/70 ml-1">Full Name *</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant px-6 py-4 rounded-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="John Doe" required type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary/70 ml-1">Email Address *</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant px-6 py-4 rounded-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="john@company.com" required type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary/70 ml-1">Service Type</label>
                    <select className="w-full bg-surface-container-lowest border border-outline-variant px-6 py-4 rounded-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" defaultValue="">
                      <option>Staffing Solutions</option>
                      <option>Candidate Inquiry</option>
                      <option>Strategic Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary/70 ml-1">Company (Optional)</label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant px-6 py-4 rounded-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="Acme Tech" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary/70 ml-1">Message *</label>
                  <textarea className="w-full bg-surface-container-lowest border border-outline-variant px-6 py-10 rounded-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all" placeholder="Tell us about your project or talent needs..." required rows="6"></textarea>
                </div>
                <button className="w-full md:w-auto bg-primary text-white flex justify-center items-center gap-3 px-10 py-5 rounded-md font-bold tracking-tight shadow-xl shadow-primary/20 hover:opacity-90 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
                {isSuccess && (
                  <div className="mt-4 p-4 bg-secondary/10 text-secondary border border-secondary/20 rounded-md flex items-center gap-3 animate-pulse">
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="font-bold text-sm">Message received! Our team will contact you shortly.</span>
                  </div>
                )}
              </form>
            </div>
            {/* Map & Address */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="bg-secondary rounded-2xl overflow-hidden h-[400px] mb-8 relative">
                <img alt="stylized topographic map" className="w-full h-full object-cover opacity-50 grayscale contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDITsXasy-WyQYTDQklaEn2UuA53Sm1zcB7CD7nRG24W-qrgVZy9RVKKo8-mvC8djzU2e6VddkwKSO4NYaY5tHM3qhQ3KG-HSJHPGfY_56GQ5OKWrnGNf4FMvi1wsuEeaItoXnypTPBS9D6dZnkbb65RB1K4z8heG8Jg0hHfVYU_Dzb5yr0PHM2BqFHtDbGgwEe6SxFKPNA7SI4KCxS3ni4Y0COz5b6fwo1vdfelg5-h64YbPOfeuL86P77akCb88q-tT39zxw4Ls4C" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary p-4 rounded-full shadow-2xl animate-pulse">
                    <span className="material-symbols-outlined text-white text-3xl">location_on</span>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant shadow-sm">
                <h3 className="text-2xl font-black font-headline mb-4 text-secondary">HQ - Sheridan, WY</h3>
                <p className="text-on-surface-variant leading-relaxed text-lg mb-6">
                  123 Digital Way, Suite 400<br/>
                  Sheridan, WY 82801<br/>
                  United States
                </p>
                <div className="flex items-center text-primary font-bold gap-2">
                  <span className="material-symbols-outlined">schedule</span>
                  <span>Mon - Fri: 9:00 AM - 6:00 PM MST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
