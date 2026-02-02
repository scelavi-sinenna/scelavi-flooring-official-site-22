
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      id: "urban-commercial-pro",
      title: "Urban Commercial Pro",
      desc: "Engineered for high-traffic environments requiring maximum durability and ease of maintenance.",
      image: "solution-urban.jpg",
      tags: ["High Traffic", "Commercial", "Office"]
    },
    {
      id: "coastal-pro",
      title: "Coastal Pro",
      desc: "Tailored for high-humidity environments. Moisture-lock technology for resorts and beachfront properties.",
      image: "solution-coastal.jpg",
      tags: ["Humidity Resistant", "Resort", "Coastal"]
    },
    {
      id: "nordic-aesthetic",
      title: "Nordic Aesthetic",
      desc: "Minimalist design philosophy focused on light tones and clean textures for contemporary spaces.",
      image: "solution-nordic.jpg",
      tags: ["Minimalist", "Design-led", "Hotel"]
    },
    {
      id: "north-american-natural-home",
      title: "North American Natural Home",
      desc: "Warm wood aesthetics optimized for residential comfort and light commercial applications.",
      image: "solution-na-home.jpg",
      tags: ["Residential", "Warm Textures", "Comfort"]
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-8">
        <div className="mb-24 max-w-3xl">
          <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">OUR COLLECTIONS</h2>
          <h1 className="text-5xl md:text-7xl font-display font-black text-brand-blue mb-10 leading-tight">Professional Series.</h1>
          <p className="text-xl text-brand-blue/60 leading-relaxed">
            Our systems are categorized by performance profiles to ensure you select the right solution for your specific site challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {solutions.map((sol) => (
            <div key={sol.id} className="group">
              <div className="relative aspect-[16/10] overflow-hidden mb-8">
                <img src={`./assets/images/${sol.image}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={sol.title} />
                <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="flex gap-4 mb-4">
                {sol.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold tracking-widest text-brand-gold border border-brand-gold/20 px-3 py-1 uppercase">{tag}</span>
                ))}
              </div>
              <h3 className="text-3xl font-display font-bold text-brand-blue mb-4">{sol.title}</h3>
              <p className="text-brand-blue/60 mb-8 leading-relaxed">{sol.desc}</p>
              <Link to={`/solutions/${sol.id}`} className="inline-flex items-center gap-4 text-brand-blue font-bold tracking-widest text-[11px] group-hover:text-brand-gold transition-colors">
                VIEW TECHNICAL SPECIFICATIONS <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
