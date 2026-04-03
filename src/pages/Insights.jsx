import React from 'react';
import { Link } from 'react-router-dom';

function Insights() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section: Featured Article */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-surface-container-lowest shadow-sm overflow-hidden group rounded-md border border-outline-variant/10">
          <div className="lg:col-span-7 relative h-[400px] lg:h-[600px] overflow-hidden">
            <img alt="Workspace" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0h5R33MS2Tdknk8-9xhTQoHbOP27C6xtO914ZCi6BAf-chLoQTZbvbA9eA4t6tTq_6-8-LHfA4tyb0HRmsTQre5XlB12K8rCtAtPCK2J3Dbgek72jqqBXE6z56mH80pYs09Y79lRIGI3AGk2OGhKVbbN2gD1vCS4GMuB-BgFaIWXw7gsoxojVVu5c7KcSoLUmvp8O_gzmae7gmIb-BG5wpT52mi-Lfq69CQQKbYMJIGUSA6MgJcZfAKlWhd34QxJ6qUf9kkJhsdbw"/>
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <span className="inline-block px-3 py-1 bg-secondary text-on-secondary text-[10px] tracking-[0.2em] font-bold uppercase mb-4 rounded-sm">Featured Analysis</span>
            </div>
          </div>
          <div className="lg:col-span-5 p-10 lg:p-16 flex flex-col justify-center bg-surface-container-lowest">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter leading-tight mb-6 text-on-background">
              The Future of Remote Engineering in 2026
            </h1>
            <p className="text-primary text-lg mb-10 leading-relaxed">
              As distributed systems evolve, so does the architecture of talent. We explore how hyper-specialization and AI-integrated workflows are redefining the global engineering landscape.
            </p>
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary font-light">architecture</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Marcus Chen</p>
                  <p className="text-xs text-primary/70">Lead Architect, JP IT</p>
                </div>
              </div>
              <Link className="flex items-center space-x-2 text-secondary font-bold text-sm tracking-tight group/link" to="#">
                <span>READ ARTICLE</span>
                <span className="material-symbols-outlined text-lg transition-transform group-hover/link:translate-x-1 font-light">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Market Insights Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-secondary font-bold text-xs tracking-[0.3em] uppercase mb-2 block">Market Intelligence</span>
            <h2 className="text-3xl font-extrabold tracking-tighter">Latest Perspectives</h2>
          </div>
          <div className="flex space-x-4 border-b border-outline-variant/20 pb-2 overflow-x-auto">
            <button className="text-on-background font-bold text-sm whitespace-nowrap">All</button>
            <button className="text-primary hover:text-secondary transition-colors text-sm whitespace-nowrap">Hiring Trends</button>
            <button className="text-primary hover:text-secondary transition-colors text-sm whitespace-nowrap">Interview Tips</button>
            <button className="text-primary hover:text-secondary transition-colors text-sm whitespace-nowrap">Tech Stacks</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Card 1: Hiring Trends */}
          <article className="flex flex-col">
            <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-surface-container-low group rounded-md">
              <img alt="Hiring Trends" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkis43rf6X1BVdJ0BVxL1MRWDlpB-QYohjeN6HW7yslUjT-wbJm2_7ZJ6zAIE34OVgAGJFavJYZsyBb43SzdSYy43miVHvzMlnD_TF21icOiGqFSOzOCUwZ8vpIvj_XE9xUF79Y_pMFVznQzeVRN4IJm2-3Fsv2qiw-Ye_PC6C61aH1GVfWDFinNTjtB1CDO06Ut_LDXqfJ3Ng9NA82pFoqB0k_zDJlHzqG71PkS-JlCrEtdORSAvaFDH1lLUyplZVy82jNvqMglxo"/>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-on-surface text-[10px] font-bold tracking-wider uppercase rounded-sm">Hiring Trends</span>
              </div>
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-3 hover:text-secondary transition-colors cursor-pointer">The Great Skill Synthesis: Why Logic Over Language Matters</h3>
            <p className="text-primary text-sm leading-relaxed mb-6 line-clamp-3">
              In 2024, the demand for specific language expertise is being eclipsed by the need for systemic logical reasoning and architectural thinking.
            </p>
            <Link className="mt-auto flex items-center space-x-1 text-secondary font-bold text-xs tracking-widest group/more" to="#">
              <span>READ MORE</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover/more:translate-x-1 font-light">chevron_right</span>
            </Link>
          </article>
          
          {/* Card 2: Interview Tips */}
          <article className="flex flex-col">
            <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-surface-container-low group rounded-md">
              <img alt="Interview Tips" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-OgKr0rFAWUVPxIKdXX0unbIqsaiupMhh9aN3A-ISyB3V56PcbqIzfaOE4MA6ZXVIV-dPG-nnZsvVs8Mv2KW8TkZXXVIcOMZOHbhTAR5u6qPfOKdIrAgerZIghWOlqegwk22rW9obqFK0qb32y2AowCUF-Gpzmga_lc5uqPpBXISai4NmygrjhgJEjNLVPA9KNAQFlJmh7tnngUEhLWOR4xm_pp82CZsN-M44Tv_pw4U_W02sOu5Z2BWC_RwUBwSZFd2LIPXOUXG7"/>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-on-surface text-[10px] font-bold tracking-wider uppercase rounded-sm">Interview Tips</span>
              </div>
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-3 hover:text-secondary transition-colors cursor-pointer">Cracking the Architectural Deep-Dive</h3>
            <p className="text-primary text-sm leading-relaxed mb-6 line-clamp-3">
              Senior candidates often fail not on syntax, but on scalability. Learn how to whiteboard your way through complex system design interviews.
            </p>
            <Link className="mt-auto flex items-center space-x-1 text-secondary font-bold text-xs tracking-widest group/more" to="#">
              <span>READ MORE</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover/more:translate-x-1 font-light">chevron_right</span>
            </Link>
          </article>
          
          {/* Card 3: Tech Stacks */}
          <article className="flex flex-col">
            <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-surface-container-low group rounded-md">
              <img alt="Tech Stacks" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJWivuvEBhrkfP4lCw3VbTrdTsmhzPyOKxmQjKSNBoayoAcE5i7cx1rNA-CVvmqblXqm_RU6lqu_zq-kws0keedA0yACGx7Pw1vIMWfr2xO-A7ogEIR57r4XyMVCJru0j0NJ91mXeomrg5jq50kmbU3T5fztnPA0M9ClHDhTgJoPBZIDpQXB3fDqgfIn4zRPZvKs1ahEEsEwqoAYELmzmEQq2cWwV-H5Bg22L2JuklqIIeN1nvGkpJL1Pch5ZpfSa4pZqzQVDhEw_s"/>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-on-surface text-[10px] font-bold tracking-wider uppercase rounded-sm">Tech Stacks</span>
              </div>
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-3 hover:text-secondary transition-colors cursor-pointer">Rust vs Go: The Performance Paradox in Cloud Native</h3>
            <p className="text-primary text-sm leading-relaxed mb-6 line-clamp-3">
              We analyze current market demand across Fortune 500 tech teams to see which backend languages are winning the war for efficiency.
            </p>
            <Link className="mt-auto flex items-center space-x-1 text-secondary font-bold text-xs tracking-widest group/more" to="#">
              <span>READ MORE</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover/more:translate-x-1 font-light">chevron_right</span>
            </Link>
          </article>
          
          {/* Card 4: Asymmetric Grid Element */}
          <article className="md:col-span-2 flex flex-col md:flex-row bg-surface-container-low overflow-hidden rounded-md group">
            <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
              <img alt="Talent Culture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX9UDyDlF43eRvnrfDTpx0g2V6QmD3U3ghNeHp4GfwsIIg1whJYqiWFLQxH6TEZTe6037_wjn92qtt1rWjaXthBka1ofCu6gRZyKGIB8kcOxfnd4JwRENULtgilsGqSPLHdVYjemSopZrmkFnzyYDQyTTpArs7Kp2pCObAe2or38HbMt7DYmW9SB6NZtpJJogj7GsL9nkop9u6yplGK7b9Owl1iEB_tWIhygpoVQZaLONCOyjG6w6GF4NgdZTuVUAFDUTP-5N7NTEn"/>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-secondary font-bold text-[10px] tracking-[0.2em] mb-4 uppercase">Talent Culture</span>
              <h3 className="text-2xl font-bold tracking-tight mb-4">Building Culture in Virtual Clusters</h3>
              <p className="text-primary text-sm mb-6 max-w-lg">How leading IT organizations are maintaining psychological safety and innovative friction while operating across twelve different time zones.</p>
              <Link className="flex items-center space-x-2 text-on-background font-bold text-xs group/link w-fit" to="#">
                <span className="border-b-2 border-secondary pb-1 transition-all group-hover/link:border-on-background">READ FULL REPORT</span>
              </Link>
            </div>
          </article>
          
          {/* Card 5: Brief Insights */}
          <div className="bg-primary p-8 flex flex-col justify-between text-white rounded-md">
            <span className="material-symbols-outlined text-secondary-container text-4xl mb-6">analytics</span>
            <div>
              <h3 className="text-xl font-bold mb-4">Q3 Talent Index</h3>
              <p className="text-surface-variant text-sm mb-6">Download our latest quarterly report on engineering salary benchmarks across North America and Europe.</p>
              <button onClick={() => alert("Report downloaded successfully!")} className="w-full py-3 bg-secondary-container text-on-secondary-container font-bold text-xs tracking-widest rounded-sm hover:-translate-y-1 transition-transform">DOWNLOAD PDF</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
        <div className="bg-on-background p-12 lg:p-24 relative overflow-hidden rounded-xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/10 to-transparent"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 border-2 border-secondary/20 rounded-full"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-white text-4xl lg:text-5xl font-extrabold tracking-tighter mb-6">Stay Ahead of the Curve</h2>
              <p className="text-surface-variant text-lg leading-relaxed max-w-md">
                Architectural precision in your inbox. Receive weekly intelligence on tech talent, market shifts, and engineering leadership.
              </p>
            </div>
            <div>
              <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => { e.preventDefault(); alert("Subscribed successfully!"); }}>
                <input required className="flex-1 bg-white/5 border-b border-white/20 text-white px-2 py-4 focus:outline-none focus:border-secondary transition-colors placeholder:text-surface-variant/40" placeholder="Professional Email" type="email"/>
                <button type="submit" className="bg-secondary text-white font-bold py-4 px-10 rounded-sm hover:bg-secondary/90 transition-colors">SUBSCRIBE</button>
              </form>
              <p className="text-[10px] text-surface-variant/50 mt-4 tracking-wider">NO SPAM. JUST PURE INTELLIGENCE. UNREGISTER AT ANY TIME.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Insights;
