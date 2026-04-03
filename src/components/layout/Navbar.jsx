import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/80 dark:bg-[#1A1A1B] glass-nav transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto h-20">
        <Link to="/" className="text-xl font-black text-[#1A1A1B] dark:text-white tracking-tighter font-headline">
          JP IT Staffing
        </Link>
        <div className="hidden md:flex items-center space-x-8 font-manrope text-sm tracking-tight">
          <Link to="/" className={`${location.pathname === '/' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Home</Link>
          <Link to="/about" className={`${location.pathname === '/about' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>About</Link>
          <Link to="/solutions" className={`${location.pathname === '/solutions' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Solutions</Link>
          <Link to="/clients" className={`${location.pathname === '/clients' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Clients</Link>
          <Link to="/contact" className={`${location.pathname === '/contact' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Contact</Link>
          <Link to="/careers" className={`${location.pathname === '/careers' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Careers</Link>
          <Link to="/insights" className={`${location.pathname === '/insights' ? 'text-[#10B981] font-bold border-b-2 border-[#10B981] pb-1' : 'text-[#191c1e] dark:text-[#d8dadc] font-medium hover:text-[#10B981]'} transition-colors duration-200`}>Insights</Link>
        </div>
        <button onClick={() => navigate('/contact')} className="bg-[#10B981] text-white px-6 py-2.5 rounded transform transition-all duration-100 ease-in-out active:scale-95 hover:opacity-90 font-semibold text-sm shadow-lg shadow-primary/20">
          Book Consultation
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
