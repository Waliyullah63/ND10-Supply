import React from 'react';
import { motion } from 'motion/react';
import { Shield, Award, CheckCircle, ExternalLink } from 'lucide-react';

export const Brands = () => {
  const brands = [
    {
      name: "Bobrick",
      logo: "https://picsum.photos/seed/bobrick/400/200",
      description: "The industry leader in commercial restroom accessories. Bobrick provides high-quality, durable, and ADA-compliant solutions for every type of commercial building.",
      specialties: ["Restroom Accessories", "Toilet Partitions", "Hand Dryers"]
    },
    {
      name: "Bradley",
      logo: "https://picsum.photos/seed/bradley/400/200",
      description: "Known for innovative washroom solutions and emergency safety equipment. Bradley products are engineered for performance and sustainability.",
      specialties: ["Washfountains", "Emergency Showers", "Lockers"]
    },
    {
      name: "Asi",
      logo: "https://picsum.photos/seed/asi/400/200",
      description: "American Specialties, Inc. offers the most comprehensive collection of washroom accessories in the industry, focusing on design and functionality.",
      specialties: ["Soap Dispensers", "Hand Dryers", "Baby Changing Stations"]
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Header */}
      <section className="bg-stone-50 py-20 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Trusted Brands</h1>
          <p className="text-brand-primary/60 max-w-2xl mx-auto text-lg">
            We partner with the world's leading manufacturers of Division 10 specialties 
            to ensure your project meets the highest standards of quality and compliance.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {brands.map((brand, idx) => (
              <motion.div 
                key={brand.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center gap-16 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div className="aspect-video rounded-3xl overflow-hidden bg-stone-100 border border-black/5 mb-8">
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-6">
                    <Award className="text-brand-accent" size={24} />
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-primary/40">Authorized Distributor</span>
                  </div>
                  <h2 className="text-4xl font-bold mb-6">{brand.name}</h2>
                  <p className="text-lg text-brand-primary/70 leading-relaxed mb-8">
                    {brand.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {brand.specialties.map(spec => (
                      <div key={spec} className="flex items-center space-x-2 text-sm font-medium">
                        <CheckCircle className="text-emerald-500" size={18} />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                  <button className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full flex items-center space-x-2 hover:bg-brand-primary/90 transition-all">
                    <span>View {brand.name} Catalog</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-24 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Committed to Compliance</h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                All products sourced through ND10 Supply are guaranteed to meet or exceed 
                current ADA (Americans with Disabilities Act) and local building code requirements. 
                We provide full submittal packages and technical data for every order.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Shield className="text-brand-accent" size={20} />
                  <span className="font-medium">ANSI A117.1 Standards</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="text-brand-accent" size={20} />
                  <span className="font-medium">LEED v4.1 Contribution</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="text-brand-accent" size={20} />
                  <span className="font-medium">BIM/Revit Support Available</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center p-8 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">ADA Compliant</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center p-8 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Sustainable Materials</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center p-8 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Commercial Grade</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center p-8 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">BIM Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
