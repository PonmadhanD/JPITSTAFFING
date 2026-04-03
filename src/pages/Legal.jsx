import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function Legal() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <header className="bg-surface-container-low pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-4 block">Compliance Framework</span>
              <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface tracking-tighter leading-none">
                Legal <br/><span className="text-primary">Standards</span>
              </h1>
            </div>
            <div className="text-right">
              <p className="text-outline text-sm font-medium">Last Updated</p>
              <p className="text-on-surface font-bold">April 3, 2026</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sticky Sidebar Navigation */}
          <aside className="lg:w-1/4">
            <div className="sticky top-24 space-y-10">
              <nav className="space-y-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-outline mb-4">Privacy Policy</p>
                  <ul className="space-y-3">
                    <li><a className="text-primary font-semibold hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#info-collection">Information Collection</a></li>
                    <li><a className="text-primary font-medium hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#data-usage">Use of Data</a></li>
                    <li><a className="text-primary font-medium hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#cookie-policy">Cookie Policy</a></li>
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-outline mb-4">Terms of Service</p>
                  <ul className="space-y-3">
                    <li><a className="text-primary font-medium hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#responsibilities">User Responsibilities</a></li>
                    <li><a className="text-primary font-medium hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#talent-services">Staffing Services</a></li>
                    <li><a className="text-primary font-medium hover:text-secondary transition-all block py-1 border-l-2 border-transparent hover:border-secondary pl-4" href="#liability">Limitation of Liability</a></li>
                  </ul>
                </div>
              </nav>
              <div className="bg-surface-container p-6 border-l-4 border-secondary rounded-r-md">
                <h4 className="text-sm font-bold mb-2">Need Clarity?</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">Our legal team is available for specific inquiries regarding your data rights.</p>
                <a className="text-xs font-bold text-secondary uppercase tracking-wider hover:underline" href="mailto:legal@jpitstaffing.com">Contact Legal Dept</a>
              </div>
            </div>
          </aside>

          {/* Main Legal Content */}
          <article className="lg:w-3/4 editorial-content">
            <div className="space-y-24">
              <section id="info-collection" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">01.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Information Collection</h2>
                </div>
                <div className="prose prose-zinc max-w-none text-on-surface-variant leading-relaxed space-y-6">
                  <p className="text-lg">At JP IT Staffing, we collect information that identifies, relates to, describes, or could reasonably be linked, directly or indirectly, with a particular consumer or device ("Personal Information").</p>
                  <div className="grid md:grid-cols-2 gap-8 mt-10">
                    <div className="bg-surface-container-lowest p-8 border-b-2 border-secondary rounded-t-md shadow-sm">
                      <h3 className="text-lg font-bold text-on-surface mb-4">Candidate Data</h3>
                      <p className="text-sm leading-relaxed">This includes resumes, professional history, skills assessments, and contact details provided during the application process.</p>
                    </div>
                    <div className="bg-surface-container-lowest p-8 border-b-2 border-primary rounded-t-md shadow-sm">
                      <h3 className="text-lg font-bold text-on-surface mb-4">Client Data</h3>
                      <p className="text-sm leading-relaxed">Organizational structures, technical requirements, and representative contact information for staffing fulfillment.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data-usage" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">02.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Use of Data</h2>
                </div>
                <div className="space-y-6 text-on-surface-variant leading-relaxed">
                  <p>We process your information to provide the services you request and for our legitimate business interests, including:</p>
                  <ul className="space-y-4 list-none pl-0">
                    <li className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-secondary pt-1">check_circle</span>
                      <span>Facilitating the recruitment process by matching candidates with appropriate job opportunities.</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-secondary pt-1">check_circle</span>
                      <span>Enhancing our technical platform through behavioral analysis and user feedback.</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-secondary pt-1">check_circle</span>
                      <span>Ensuring compliance with local employment laws and industry-standard background verification.</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section className="h-80 w-full overflow-hidden rounded-md">
                <img alt="Professional Workspace" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw_6nQ4fEIF1Mf6ekqzQsD1M5uhWfDVGY3WshFA1PdTm6VzPyWttZ638DZd_pvYOCYVS-E5WtHl6nW6D_AcAAOKtUEXpgS16EjGfot5xo0jQwLs2iuK2hgMxXNpdSji9q58zluI1DT_2GvtubU-l-0DY9ltiLKp5uTrWUsKcxoWIv8y9dWME7a9nHccDrD8XhIytRdwWy6bdr6JFQbjyNJXffY4U6sWBXX9XOydPbu56UQpnQ3naev_h6lvy7ltzd-AdyKwl3rUwSu" />
              </section>

              <section id="responsibilities" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">03.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">User Responsibilities</h2>
                </div>
                <div className="bg-surface-container-low p-10 space-y-6 rounded-md">
                  <p className="font-bold text-on-surface">By accessing the JP IT Staffing platform, you agree to:</p>
                  <div className="grid gap-6">
                    <div className="flex gap-6 items-start">
                      <span className="text-2xl font-black text-outline-variant/30">01</span>
                      <div>
                        <h4 className="font-bold text-on-surface mb-1">Accuracy of Information</h4>
                        <p className="text-sm">Provide only truthful and accurate professional information. Misrepresentation of skills or history is grounds for immediate termination of services.</p>
                      </div>
                    </div>
                    <div className="flex gap-6 items-start">
                      <span className="text-2xl font-black text-outline-variant/30">02</span>
                      <div>
                        <h4 className="font-bold text-on-surface mb-1">Security Credentials</h4>
                        <p className="text-sm">Maintain the confidentiality of any portal credentials and immediately report any unauthorized access to our security team.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="talent-services" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">04.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Staffing Services</h2>
                </div>
                <div className="space-y-6 text-on-surface-variant">
                  <p>JP IT Staffing acts as an intermediary. While we strive for the perfect match, the final employment agreement is between the client and the candidate. We do not guarantee employment or candidate performance beyond the scope of our vetting protocols.</p>
                  <blockquote className="border-l-4 border-secondary pl-8 py-4 italic text-lg font-medium text-on-surface bg-surface-container-lowest shadow-sm rounded-r-md">
                    "Our architectural approach to staffing ensures structural integrity in every placement, but does not substitute for independent professional evaluation."
                  </blockquote>
                </div>
              </section>
              
              <section id="cookie-policy" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">05.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Cookie Policy</h2>
                </div>
                <div className="space-y-6 text-on-surface-variant leading-relaxed">
                  <p>We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. Cookies are files with small amount of data which may include an anonymous unique identifier.</p>
                  <p>You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.</p>
                </div>
              </section>
              
              <section id="liability" className="scroll-mt-32">
                <div className="mb-8">
                  <span className="text-secondary text-sm font-bold block mb-2">06.0</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Limitation of Liability</h2>
                </div>
                <div className="space-y-6 text-on-surface-variant leading-relaxed">
                  <p>In no event shall JP IT Staffing, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
                </div>
              </section>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}

export default Legal;
