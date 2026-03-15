import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, FileDown, ShoppingCart, Check, Shield, Truck, Info } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [added, setAdded] = React.useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <Link to="/shop" className="text-brand-accent font-bold">Return to Catalog</Link>
        </div>
      </div>
    );
  }

  const handleAddToQuote = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Link to="/shop" className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-brand-primary/40 hover:text-brand-accent mb-10 transition-colors">
          <ChevronLeft size={14} />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-stone-50 border border-black/5">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-stone-50 border border-black/5 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                  <img src={`https://picsum.photos/seed/detail-${i}/300/300`} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-8">
              <Link 
                to={`/shop?brand=${product.brand}`}
                className="inline-block px-3 py-1 bg-stone-100 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-4 rounded hover:bg-brand-accent hover:text-brand-primary transition-colors"
              >
                {product.brand} {product.collection && `• ${product.collection}`}
              </Link>
              <h1 className="text-4xl font-bold mb-4 leading-tight">{product.name}</h1>
              <p className="text-sm text-brand-primary/40 uppercase tracking-widest font-mono">SKU: {product.sku}</p>
            </div>

            <div className="prose prose-stone mb-10">
              <p className="text-lg text-brand-primary/70 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="p-4 bg-stone-50 rounded-2xl border border-black/5 flex items-start space-x-3">
                <Shield className="text-brand-accent mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-sm">ADA Compliant</h4>
                  <p className="text-xs text-brand-primary/50">Meets all commercial accessibility standards.</p>
                </div>
              </div>
              <div className="p-4 bg-stone-50 rounded-2xl border border-black/5 flex items-start space-x-3">
                <Truck className="text-brand-accent mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-sm">In Stock</h4>
                  <p className="text-xs text-brand-primary/50">Ready for immediate nationwide shipping.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={handleAddToQuote}
                className={`flex-1 py-5 rounded-full font-bold flex items-center justify-center space-x-3 transition-all ${
                  added ? 'bg-emerald-500 text-white' : 'bg-brand-primary text-white hover:bg-brand-primary/90'
                }`}
              >
                {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                <span>{added ? 'Added to Quote' : 'Add to Quote Request'}</span>
              </button>
              <a 
                href={product.specSheetUrl}
                className="px-8 py-5 border border-black/10 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-stone-50 transition-all"
              >
                <FileDown size={20} />
                <span>Download Spec Sheet</span>
              </a>
            </div>

            <div className="border-t border-black/5 pt-8">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-6 flex items-center space-x-2">
                <Info size={16} className="text-brand-accent" />
                <span>Product Specifications</span>
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between text-sm py-2 border-b border-black/5">
                  <span className="text-brand-primary/50">Material</span>
                  <span className="font-medium">Type 304 Stainless Steel</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-black/5">
                  <span className="text-brand-primary/50">Finish</span>
                  <span className="font-medium">Satin Finish</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-black/5">
                  <span className="text-brand-primary/50">Mounting</span>
                  <span className="font-medium">Surface Mounted</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-b border-black/5">
                  <span className="text-brand-primary/50">Warranty</span>
                  <span className="font-medium">1 Year Limited</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
