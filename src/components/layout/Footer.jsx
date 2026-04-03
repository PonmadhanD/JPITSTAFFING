import { Link } from 'react-router-dom';
import { useState } from 'react';

function Footer() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network delay for newsletter submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      e.target.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  return (
    <footer className="w-full py-12 px-8 bg-[#d8dadc] dark:bg-[#121212] transition-all duration-300 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto font-manrope text-body-lg leading-relaxed">
        <div className="col-span-1 md:col-span-1">
          <div className="text-lg font-bold text-[#1A1A1B] dark:text-[#f7f9fb] mb-6">
              JP IT Staffing
          </div>
          <p className="font-manrope text-sm text-[#5f5e5f] dark:text-[#bbcabf] max-w-xs">
              Building the world's most elite tech teams through precision architectural staffing and strategic talent acquisition.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-[#1A1A1B] dark:text-[#f7f9fb] mb-6 uppercase text-xs tracking-widest">Navigation</h4>
          <div className="flex flex-col space-y-3">
            <Link to="/" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Home</Link>
            <Link to="/about" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">About</Link>
            <Link to="/solutions" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Solutions</Link>
            <Link to="/careers" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Careers</Link>
            <Link to="/insights" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Insights</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-[#1A1A1B] dark:text-[#f7f9fb] mb-6 uppercase text-xs tracking-widest">Legal</h4>
          <div className="flex flex-col space-y-3">
            <Link to="/legal#info-collection" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Privacy Policy</Link>
            <Link to="/legal#responsibilities" className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm font-medium hover:text-[#10B981] underline decoration-2 underline-offset-4 transition-opacity opacity-80 hover:opacity-100">Terms of Service</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-[#1A1A1B] dark:text-[#f7f9fb] mb-6 uppercase text-xs tracking-widest">Subscribe</h4>
          <p className="text-[#5f5e5f] dark:text-[#bbcabf] text-sm mb-4">Market insights for digital leaders.</p>
          <form onSubmit={handleSubscribe} className="flex rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant relative">
            <input required type="email" placeholder="Email" className="bg-transparent border-none px-4 py-2 w-full text-sm outline-none focus:ring-0 disabled:opacity-50" disabled={isSubmitting} />
            <button type="submit" className="bg-[#10B981] text-white px-4 py-2 hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center min-w-[44px]" disabled={isSubmitting}>
              {isSubmitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <span className="material-symbols-outlined text-sm">send</span>}
            </button>
            {isSuccess && (
              <div className="absolute inset-0 bg-[#10B981] text-white flex items-center justify-center text-xs font-bold animate-pulse">
                Subscribed!
              </div>
            )}
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#1A1A1B]/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-[#5f5e5f] dark:text-[#bbcabf]">© 2026 JP IT Staffing. Architectural Precision in Talent.</p>
        <div className="flex space-x-6">
          <span className="material-symbols-outlined text-[#5f5e5f] cursor-pointer hover:text-[#10B981] transition-colors">public</span>
          <span className="material-symbols-outlined text-[#5f5e5f] cursor-pointer hover:text-[#10B981] transition-colors">shield</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
