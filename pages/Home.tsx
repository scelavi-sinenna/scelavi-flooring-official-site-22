
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Droplets, Zap, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* MODULE 01 | Hero */}
      <section className="relative h-screen flex items-center bg-brand-blue">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="./assets/images/hero-main.jpg" 
            className="w-full h-full object-cover opacity-40 scale-105"
            alt="SCELAVI Premium Vinyl Flooring Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/60 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-8 relative z-10 pt-20">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-1 border border-brand-gold/30 bg-brand-gold/10 mb-8 transform -skew-x-12">
              <span className="text-brand-gold text-[10px] font-bold tracking-[0.3em] uppercase skew-x-12 inline-block">
                European Design + Stable Manufacturing
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white leading-[1] tracking-tighter mb-8">
              Manufactured <br/>
              <span className="text-brand-gold">to Deliver.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed mb-12 max-w-2xl">
              High-quality Vinyl, SPC, and LVT flooring systems engineered for predictable outcomes. Built for project buyers seeking lower risk.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/solutions" className="px-10 py-5 bg-brand-gold text-brand-blue font-bold tracking-widest text-xs hover:bg-white transition-all transform hover:scale-105 flex items-center gap-3">
                EXPLORE SOLUTIONS <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="px-10 py-5 border border-white/20 text-white font-bold tracking-widest text-xs hover:bg-white/10 transition-all flex items-center gap-3">
                REQUEST PROJECT SUPPORT
              </Link>
            </div>
          </div>
        </div>
        
        {/* Micro Tag Line - Hero Sub */}
        <div className="absolute bottom-12 left-8 hidden lg:block">
            <p className="text-[10px] tracking-[0.4em] uppercase text-white/30 font-medium">
                Project procurement · High-spec applications · Manufacturer-led delivery
            </p>
        </div>
      </section>

      {/* MODULE 02 | Value Pillars */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end mb-24">
            <div className="lg:col-span-7">
              <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">THE SYSTEM LOGIC</h2>
              <p className="text-3xl md:text-5xl font-display font-bold text-brand-blue leading-tight">
                Combining European design logic with stable China manufacturing to <span className="text-brand-gold">eliminate project uncertainty.</span>
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-brand-blue/60 leading-relaxed mb-6">
                SCELAVI is a manufacturer-led surface solution provider. Our system is designed for project-oriented buyers who need assurance — not just materials.
              </p>
              <Link to="/why-scelavi" className="group flex items-center gap-4 text-brand-blue font-bold tracking-widest text-[11px] hover:text-brand-gold transition-colors">
                LEARN ABOUT OUR SYSTEM <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "European Design", desc: "Long-lasting aesthetic appeal translated into build-ready specs.", img: "brand-pillar-01.jpg", icon: <Award className="w-6 h-6"/> },
              { title: "Stable Manufacturing", desc: "Strict quality controls ensuring batch repeatability and consistency.", img: "brand-pillar-02.jpg", icon: <Shield className="w-6 h-6"/> },
              { title: "Project-Risk Control", desc: "Early-stage risk assessment to ensure no on-site delays or failures.", img: "brand-pillar-03.jpg", icon: <Zap className="w-6 h-6"/> },
              { title: "System Delivery", desc: "Full accountability across production, delivery, and installation stages.", img: "brand-pillar-04.jpg", icon: <Droplets className="w-6 h-6"/> },
            ].map((pillar, i) => (
              <div key={i} className="group relative h-[500px] overflow-hidden bg-brand-blue">
                <img src={`./assets/images/${pillar.img}`} className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-110" alt={pillar.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="text-brand-gold mb-4 transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {pillar.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 transform translate-y-4 opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
                    {pillar.desc}
                  </p>
                  <div className="w-12 h-1 bg-brand-gold transition-all duration-500 group-hover:w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULE 03 | Solutions Entry */}
      <section className="py-32 bg-brand-grey">
        <div className="container mx-auto px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
              <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">COLLECTIONS</h2>
              <p className="text-4xl md:text-5xl font-display font-black text-brand-blue">Tailored for Every <br/><span className="italic font-light">Project Scenario.</span></p>
            </div>
            <Link to="/solutions" className="px-10 py-5 bg-brand-blue text-white font-bold tracking-widest text-[10px] hover:bg-brand-gold hover:text-brand-blue transition-all">
              EXPLORE ALL SOLUTIONS
            </Link>
          </div>

          <div className="asymmetric-grid gap-8">
            <div className="col-span-12 lg:col-span-8 group relative overflow-hidden h-[450px]">
                <img src="./assets/images/solution-nordic.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Nordic Aesthetic" />
                <div className="absolute inset-0 bg-brand-blue/40 group-hover:bg-brand-blue/10 transition-colors"></div>
                <div className="absolute bottom-0 left-0 p-12">
                    <h3 className="text-3xl font-display font-black text-white mb-4">Nordic Aesthetic</h3>
                    <p className="text-white/80 max-w-md mb-8">Designed for minimalist spaces focused on natural light and boutique hospitality.</p>
                    <Link to="/solutions/nordic-aesthetic" className="text-brand-gold font-bold tracking-widest text-[10px] flex items-center gap-3">
                        DISCOVER SERIES <ChevronRight size={14}/>
                    </Link>
                </div>
            </div>
            <div className="col-span-12 lg:col-span-4 group relative overflow-hidden h-[450px]">
                <img src="./assets/images/solution-coastal.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Coastal Pro" />
                <div className="absolute inset-0 bg-brand-blue/40"></div>
                <div className="absolute bottom-0 left-0 p-10">
                    <h3 className="text-2xl font-display font-bold text-white mb-4">Coastal Pro</h3>
                    <p className="text-white/80 text-sm mb-6">Moisture-resistant systems for humidity-challenged environments.</p>
                    <Link to="/solutions/coastal-pro" className="text-brand-gold font-bold tracking-widest text-[10px] flex items-center gap-3">
                        DISCOVER SERIES <ChevronRight size={14}/>
                    </Link>
                </div>
            </div>
            <div className="col-span-12 lg:col-span-5 group relative overflow-hidden h-[450px]">
                <img src="./assets/images/solution-urban.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Urban Commercial Pro" />
                <div className="absolute inset-0 bg-brand-blue/40"></div>
                <div className="absolute bottom-0 left-0 p-10">
                    <h3 className="text-2xl font-display font-bold text-white mb-4">Urban Commercial Pro</h3>
                    <p className="text-white/80 text-sm mb-6">Engineered for high-traffic retail, office, and mixed-use developments.</p>
                    <Link to="/solutions/urban-commercial-pro" className="text-brand-gold font-bold tracking-widest text-[10px] flex items-center gap-3">
                        DISCOVER SERIES <ChevronRight size={14}/>
                    </Link>
                </div>
            </div>
            <div className="col-span-12 lg:col-span-7 group relative overflow-hidden h-[450px]">
                <img src="./assets/images/solution-na-home.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="North American Natural Home" />
                <div className="absolute inset-0 bg-brand-blue/40"></div>
                <div className="absolute bottom-0 left-0 p-10">
                    <h3 className="text-3xl font-display font-black text-white mb-4">North American Natural Home</h3>
                    <p className="text-white/80 text-sm mb-6">Authentic wood aesthetics optimized for residential comfort and light commercial use.</p>
                    <Link to="/solutions/north-american-natural-home" className="text-brand-gold font-bold tracking-widest text-[10px] flex items-center gap-3">
                        DISCOVER SERIES <ChevronRight size={14}/>
                    </Link>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 04 | Why SCELAVI CTA Section */}
      <section className="relative py-40 bg-brand-blue">
        <img src="./assets/images/risk-control-bg.jpg" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Risk Control" />
        <div className="container mx-auto px-8 relative z-10 text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-sm font-bold tracking-[0.5em] text-brand-gold uppercase mb-10">WHY CHOOSE SCELAVI</h2>
                <h3 className="text-4xl md:text-6xl font-display font-black text-white mb-12 leading-tight">
                    How design intent, manufacturing control and delivery accountability are <span className="italic text-brand-gold">aligned as one system.</span>
                </h3>
                <div className="flex flex-col md:row justify-center gap-8">
                    <Link to="/why-scelavi" className="px-12 py-6 bg-brand-gold text-brand-blue font-bold tracking-widest text-[11px] hover:bg-white transition-all transform hover:-translate-y-2">
                        WHY SCELAVI – HOW WE CONTROL PROJECT RISK
                    </Link>
                </div>
            </div>
        </div>
      </section>

      {/* MODULE 05 | Projects Exploration */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
                <div className="lg:col-span-5">
                    <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">GLOBAL IMPACT</h2>
                    <h3 className="text-4xl font-display font-bold text-brand-blue mb-8 leading-tight">Across hospitality, commercial and residential projects.</h3>
                    <p className="text-brand-blue/60 leading-relaxed mb-10">
                        SCELAVI systems have been applied to control risk, maintain consistency and deliver predictable outcomes in diverse environments globally.
                    </p>
                    <Link to="/projects" className="inline-flex items-center gap-4 px-10 py-5 border border-brand-blue text-brand-blue font-bold tracking-widest text-[10px] hover:bg-brand-blue hover:text-white transition-all">
                        EXPLORE OUR PROJECTS <ArrowRight size={16}/>
                    </Link>
                </div>
                <div className="lg:col-span-7">
                    <div className="relative aspect-video overflow-hidden">
                        <img src="./assets/images/project-01.jpg" className="w-full h-full object-cover" alt="Project Showcase" />
                        <div className="absolute -bottom-8 -left-8 p-12 bg-brand-gold text-brand-blue">
                            <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2">LATEST COMPLETION</p>
                            <h4 className="text-2xl font-display font-black">Metropolis Retail Plaza</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* MODULE 06 | Contact & Engagement */}
      <section className="py-32 bg-brand-grey border-t border-black/5">
        <div className="container mx-auto px-8">
            <div className="text-center mb-20">
                <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">PREDICTABLE EXCELLENCE</h2>
                <h3 className="text-4xl md:text-5xl font-display font-black text-brand-blue">Engineering Trust, <br/>Surface by Surface.</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
                <div className="text-center">
                    <div className="w-20 h-20 bg-white shadow-xl flex items-center justify-center mx-auto mb-8 border border-brand-gold/10">
                        <Shield className="text-brand-gold" size={32}/>
                    </div>
                    <h4 className="text-lg font-bold text-brand-blue mb-4">Visual Consistency</h4>
                    <p className="text-sm text-brand-blue/50">From sample approval to final installation, the aesthetic remains unchanged.</p>
                </div>
                <div className="text-center">
                    <div className="w-20 h-20 bg-white shadow-xl flex items-center justify-center mx-auto mb-8 border border-brand-gold/10">
                        <Zap className="text-brand-gold" size={32}/>
                    </div>
                    <h4 className="text-lg font-bold text-brand-blue mb-4">Reduced Rework</h4>
                    <p className="text-sm text-brand-blue/50">Minimizing on-site disruption and costly delays through early risk control.</p>
                </div>
                <div className="text-center">
                    <div className="w-20 h-20 bg-white shadow-xl flex items-center justify-center mx-auto mb-8 border border-brand-gold/10">
                        <Award className="text-brand-gold" size={32}/>
                    </div>
                    <h4 className="text-lg font-bold text-brand-blue mb-4">Predictable Delivery</h4>
                    <p className="text-sm text-brand-blue/50">Complex projects delivered with full accountability and verified results.</p>
                </div>
            </div>

            <div className="bg-brand-blue p-12 lg:p-24 text-center text-white">
                <h3 className="text-3xl lg:text-5xl font-display font-bold mb-8">Ready to Align Your Project?</h3>
                <p className="text-white/50 text-lg mb-12 max-w-2xl mx-auto">
                    Align design intent, manufacturing control, and on-site delivery early — before risks turn into costs.
                </p>
                <Link to="/contact" className="px-16 py-6 bg-brand-gold text-brand-blue font-bold tracking-[0.2em] text-[11px] hover:bg-white transition-all transform hover:scale-105 inline-block">
                    START A PROJECT CONVERSATION
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
