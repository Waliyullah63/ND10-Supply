import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, FileText, Package, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, COLLECTIONS } from '../constants';

export const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-brand-primary">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://picsum.photos/seed/construction/1920/1080" 
            alt="Construction background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-brand-accent text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6 rounded">
              Division 10 Specialists
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Commercial Construction <br />
              <span className="text-brand-accent italic font-serif font-normal">Supplies Nationwide.</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 leading-relaxed">
              ND10 Supply provides general contractors with high-quality restroom accessories, 
              grab bars, and mirrors from top manufacturers like Bobrick, Bradley, and ASI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop" 
                className="px-8 py-4 bg-white text-brand-primary font-bold rounded-full flex items-center justify-center space-x-2 hover:bg-brand-accent hover:text-brand-primary transition-all"
              >
                <span>Browse Product Catalog</span>
                <ArrowRight size={18} />
              </Link>
              <Link 
                to="/quote" 
                className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-full flex items-center justify-center hover:bg-white/10 transition-all"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="py-12 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <Package className="text-brand-accent mb-3" size={32} />
              <span className="text-2xl font-bold">150+</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Bobrick Products</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Truck className="text-brand-accent mb-3" size={32} />
              <span className="text-2xl font-bold">Nationwide</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Fast Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <ShieldCheck className="text-brand-accent mb-3" size={32} />
              <span className="text-2xl font-bold">ADA</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Compliant Materials</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <FileText className="text-brand-accent mb-3" size={32} />
              <span className="text-2xl font-bold">RFQ</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Quick Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bobrick Collections */}
      <section className="py-24 bg-brand-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Bobrick Signature Collections</h2>
            <p className="text-white/60 max-w-2xl">
              Elevate your commercial restroom design with Bobrick's curated collections, 
              offering cohesive aesthetics and industry-leading performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COLLECTIONS.map((col) => (
              <Link 
                key={col.name} 
                to={`/shop?col=${col.name}`}
                className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={col.image} 
                    alt={col.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 flex items-center justify-between">
                  <span>{col.name}</span>
                  <ArrowRight size={20} className="text-brand-accent opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {col.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Featured Bobrick Products</h2>
            <p className="text-brand-primary/60 max-w-2xl mx-auto">
              Industry standard restroom accessories for commercial projects. 
              High-grade stainless steel construction for maximum durability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product) => (
              <div key={product.id} className="group">
                <div className="aspect-square overflow-hidden rounded-2xl bg-stone-100 mb-4 relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                      {product.brand}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-brand-primary mb-1 line-clamp-2 h-12">{product.name}</h3>
                <p className="text-xs text-brand-primary/40 uppercase tracking-widest mb-4">SKU: {product.sku}</p>
                <Link 
                  to={`/product/${product.id}`}
                  className="w-full py-3 border border-black/10 rounded-full text-sm font-bold flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-brand-primary mb-6">Need a Custom Quote for Your Project?</h2>
          <p className="text-brand-primary/80 text-lg mb-10 max-w-2xl mx-auto">
            Our team specializes in large-scale commercial bids. Send us your hardware schedule 
            or product list and we'll provide competitive pricing within 24 hours.
          </p>
          <Link 
            to="/quote" 
            className="px-10 py-5 bg-brand-primary text-white font-bold rounded-full inline-flex items-center space-x-3 hover:scale-105 transition-transform shadow-xl"
          >
            <span>Request a Project Quote</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};
