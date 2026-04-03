import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Clients from './pages/Clients';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import Legal from './pages/Legal';
import Insights from './pages/Insights';
import NotFound from './pages/NotFound';
import SEO from './components/SEO';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<><SEO title="Home" description="JP IT Staffing - Premier architectural tech recruiting and elite engineering talent." /><Home /></>} />
            <Route path="/solutions" element={<><SEO title="Solutions" description="Explore our IT, Staffing, and Digital Marketing structural solutions." /><Solutions /></>} />
            <Route path="/about" element={<><SEO title="About Us" description="Learn about JP IT Staffing's legacy and mission to architect global tech teams." /><About /></>} />
            <Route path="/clients" element={<><SEO title="Clients" description="See the industry leaders who trust JP IT Staffing to build their technological edge." /><Clients /></>} />
            <Route path="/contact" element={<><SEO title="Contact" description="Get in touch with JP IT Staffing to scale your technical infrastructure." /><Contact /></>} />
            <Route path="/careers" element={<><SEO title="Careers & Job Board" description="Build your legacy in code. Explore our current structural engineering and developer opportunities." /><Careers /></>} />
            <Route path="/legal" element={<><SEO title="Legal & Privacy" description="Review JP IT Staffing's compliance framework, privacy policy, and terms of service." /><Legal /></>} />
            <Route path="/insights" element={<><SEO title="Market Insights" description="Read our latest perspectives on hiring trends, tech stacks, and team culture." /><Insights /></>} />
            <Route path="*" element={<><SEO title="404 Not Found" description="The page you are looking for has been deconstructed or moved." /><NotFound /></>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
