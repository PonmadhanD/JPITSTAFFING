import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  
  const testimonials = [
    {
      quote: "JP IT Staffing didn't just find us a candidate; they found us a CTO who transformed our entire cloud strategy in six months.",
      name: "Marcus Chen",
      role: "Founder, NexaCloud",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa9gpNyiTHsBmTjF4vA1vZNNoF4HcafDNnw9YCDatHplqjzhyy6cTaBJrNlrCeEHVVFeiwWYmdw882AVWKJ1kzd0XR_8g0cAdYcUPPWWWfN_oTWNqhR3sa7kZStXhZY3-Y5fONvcng9ZvdprH27qYECRALADU3s_4A3z5XHCjzdiV7odi_GZ4e6QyvF7BowI-lmopFAIXI-CYHI1KP-M5hnn824fymHTjdRYNv0pSxGRoFCxbk4FX7fZPmWpEwS5PqzzdXOUgGvZQP"
    },
    {
      quote: "The speed and precision of their technical recruitment is unmatched. We expanded our engineering team by 40% without compromising on quality.",
      name: "Sarah Jenkins",
      role: "VP of Engineering, DataSphere",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjXx18I4AOYxQLf-J-mWq1JQrIOLApBOKL6D0t6z6twKIPhPmRh2uKLUc8nZYopxu0m9NkEYs5Iwlz9sLSXOJkZLix9kKvwH_b76XWGVZa53eDVxfFIB0ejtY1C79kTIWfDffRrlTSSwFRnsG2m9t-FR4w72HH_1_3zq3NjE1YvZkNT_KMTos4iQ22gb4JfNLk8qD6jS8gv0gopQwoLZOXBNCSvBvtBi6D5jFC0K3q_TXSTF5ELHw7YSO5gWj_KpI7oGcNjjMIP8Ve"
    }
  ];
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const handleNext = () => setCurrentTestimonial((curr) => (curr + 1) % testimonials.length);
  const handlePrev = () => setCurrentTestimonial((curr) => (curr - 1 + testimonials.length) % testimonials.length);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold mb-6 tracking-wider uppercase">
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
              Innovation in Staffing
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
              Scaling Businesses with <span className="text-primary italic">Smart IT</span> &amp; Marketing Solutions.
            </h1>
            <p className="text-xl text-on-surface-variant mb-10 max-w-xl leading-relaxed">
              We bridge the gap between elite tech talent and visionary companies. Tailored staffing and high-impact digital strategies designed for the modern architect.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/solutions')} className="emerald-gradient text-on-primary font-headline font-bold px-8 py-4 rounded transition-transform hover:-translate-y-1 active:scale-95 shadow-lg shadow-primary/20">
                Get Started
              </button>
              <button onClick={() => navigate('/solutions')} className="bg-transparent border border-outline-variant/30 text-primary font-headline font-bold px-8 py-4 rounded hover:bg-surface-container-high transition-all">
                View Services
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700">
              <img alt="Modern Office" className="w-full h-[500px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1M3UemgeXBQq77_7ZLIGFU9WL3zPST3u5VHDaqsUF_en8CLRBrmWPxbK37QXTj0EJEfDx9tMkWwZXLYIjPzA7J0vkxwEdj4cUFy06ZrynCo-9mHHf-4K6IYR_5ebVZDd3TI7HlPJLsa9Pa0JMns9pNREjlnCjvv8t1z9xfh6ekl0mIB1Y9b2q9Xiy2js7pVwu6XgcaiPWaYVmCDiNiF0bIKU1vxQBZ17iYtqaLGJENRd9sC17vbe4mYLB9pOcTzC14UgVeWWxJYQM" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
            {/* Abstract Glows */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-center font-label text-xs font-bold uppercase tracking-[0.2em] text-outline mb-10">Trusted by Global Infrastructure Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl">cloud</span>
              <span className="font-headline font-bold text-xl">Microsoft</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl">terminal</span>
              <span className="font-headline font-bold text-xl">AWS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl">google</span>
              <span className="font-headline font-bold text-xl">Google Cloud</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl">database</span>
              <span className="font-headline font-bold text-xl">Oracle</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16">
            <h2 className="font-headline text-4xl font-extrabold mb-4 tracking-tight text-on-surface">Enterprise-Grade Solutions</h2>
            <div className="w-20 h-1.5 emerald-gradient rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* IT Solutions */}
            <div className="group bg-surface-container-lowest p-10 rounded transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
              <div className="w-14 h-14 bg-primary/10 rounded flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">settings_ethernet</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">IT Solutions</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Architecture-first approach to infrastructure, cloud migration, and cybersecurity resilience.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  Cloud Infrastructure
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  Network Architecture
                </li>
              </ul>
              <Link to="/solutions" className="inline-flex items-center font-bold text-primary hover:gap-3 transition-all">
                Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </Link>
            </div>
            {/* Digital Marketing */}
            <div className="group bg-surface-container-lowest p-10 rounded transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/5 hover:-translate-y-2">
              <div className="w-14 h-14 bg-secondary/10 rounded flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">campaign</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Digital Marketing</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Data-driven growth strategies that position your brand at the center of the digital conversation.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  SEO &amp; Performance
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  Content Strategy
                </li>
              </ul>
              <Link to="/solutions" className="inline-flex items-center font-bold text-secondary hover:gap-3 transition-all">
                Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </Link>
            </div>
            {/* Staffing */}
            <div className="group bg-surface-container-lowest p-10 rounded transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
              <div className="w-14 h-14 bg-primary/10 rounded flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">group_add</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Staffing</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Elite talent acquisition for high-stakes technical roles and executive leadership teams.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  Tech Headhunting
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                  Contract-to-Hire
                </li>
              </ul>
              <Link to="/solutions" className="inline-flex items-center font-bold text-primary hover:gap-3 transition-all">
                Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-headline text-4xl font-extrabold mb-6 text-on-surface">Voices of Success</h2>
              <p className="text-on-surface-variant text-lg mb-10">We don't just fill seats; we build teams that define industries. Hear from our global partners.</p>
              <div className="space-y-6">
                <div className="bg-surface-container-lowest p-8 rounded shadow-sm relative border-l-4 border-primary">
                  <span className="material-symbols-outlined text-primary/20 text-6xl absolute top-4 right-4" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
                  <p className="text-on-surface leading-relaxed mb-6 relative z-10 italic">
                    "{testimonials[currentTestimonial].quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img alt="Executive" className="w-12 h-12 rounded-full object-cover" src={testimonials[currentTestimonial].img} />
                    <div>
                      <h4 className="font-bold text-sm text-on-surface">{testimonials[currentTestimonial].name}</h4>
                      <p className="text-xs text-on-surface-variant">{testimonials[currentTestimonial].role}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button onClick={handlePrev} className="w-12 h-12 rounded border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button onClick={handleNext} className="w-12 h-12 rounded border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded overflow-hidden shadow-2xl">
                <img alt="Professional Success" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjXx18I4AOYxQLf-J-mWq1JQrIOLApBOKL6D0t6z6twKIPhPmRh2uKLUc8nZYopxu0m9NkEYs5Iwlz9sLSXOJkZLix9kKvwH_b76XWGVZa53eDVxfFIB0ejtY1C79kTIWfDffRrlTSSwFRnsG2m9t-FR4w72HH_1_3zq3NjE1YvZkNT_KMTos4iQ22gb4JfNLk8qD6jS8gv0gopQwoLZOXBNCSvBvtBi6D5jFC0K3q_TXSTF5ELHw7YSO5gWj_KpI7oGcNjjMIP8Ve" />
              </div>
              <div className="absolute -bottom-6 -right-6 emerald-gradient text-on-primary p-8 rounded max-w-xs shadow-2xl">
                <div className="text-3xl font-black mb-1 tracking-tighter">98%</div>
                <p className="text-xs font-medium uppercase tracking-widest opacity-80">Retention rate for placed talent in 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
