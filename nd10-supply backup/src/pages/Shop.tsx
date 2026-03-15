import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ChevronRight, FileDown, Plus, Tag, Layers } from 'lucide-react';
import { PRODUCTS, BRANDS, COLLECTIONS } from '../constants';
import { motion } from 'motion/react';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeBrand = searchParams.get('brand') || 'All';
  const activeCollection = searchParams.get('col') || 'All';
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesBrand = activeBrand === 'All' || p.brand === activeBrand;
    const matchesCol = activeCollection === 'All' || p.collection === activeCollection;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesCol && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50 pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs uppercase tracking-widest opacity-40 mb-8">
          <Link to="/" className="hover:text-brand-accent">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-primary font-bold">Shop Catalog</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-28 space-y-10">
              {/* Brand Filter */}
              <div>
                <h2 className="text-lg font-bold mb-6 flex items-center space-x-2">
                  <Tag size={18} />
                  <span>Brands</span>
                </h2>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => {
                        const newParams = new URLSearchParams(searchParams);
                        newParams.delete('brand');
                        setSearchParams(newParams);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeBrand === 'All' 
                          ? 'bg-brand-primary text-white shadow-lg' 
                          : 'bg-white hover:bg-stone-100 text-brand-primary/70'
                      }`}
                    >
                      All Brands
                    </button>
                  </li>
                  {BRANDS.map(brand => (
                    <li key={brand.id}>
                      <button
                        onClick={() => {
                          const newParams = new URLSearchParams(searchParams);
                          newParams.set('brand', brand.name);
                          setSearchParams(newParams);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          activeBrand === brand.name 
                            ? 'bg-brand-primary text-white shadow-lg' 
                            : 'bg-white hover:bg-stone-100 text-brand-primary/70'
                        }`}
                      >
                        {brand.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Collections Filter */}
              <div>
                <h2 className="text-lg font-bold mb-6 flex items-center space-x-2">
                  <Layers size={18} />
                  <span>Collections</span>
                </h2>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => {
                        const newParams = new URLSearchParams(searchParams);
                        newParams.delete('col');
                        setSearchParams(newParams);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeCollection === 'All' 
                          ? 'bg-brand-primary text-white shadow-lg' 
                          : 'bg-white hover:bg-stone-100 text-brand-primary/70'
                      }`}
                    >
                      All Collections
                    </button>
                  </li>
                  {COLLECTIONS.map(col => (
                    <li key={col.name}>
                      <button
                        onClick={() => {
                          const newParams = new URLSearchParams(searchParams);
                          newParams.set('col', col.name);
                          setSearchParams(newParams);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          activeCollection === col.name 
                            ? 'bg-brand-primary text-white shadow-lg' 
                            : 'bg-white hover:bg-stone-100 text-brand-primary/70'
                        }`}
                      >
                        {col.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-brand-accent/10 rounded-2xl border border-brand-accent/20">
                <h3 className="font-bold text-sm mb-2">Need Help?</h3>
                <p className="text-xs text-brand-primary/60 mb-4 leading-relaxed">
                  Can't find a specific model? We can source any Division 10 item.
                </p>
                <Link to="/contact" className="text-xs font-bold text-brand-accent hover:underline">
                  Contact Sales Support
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <h1 className="text-3xl font-bold">
                {activeCollection !== 'All' ? activeCollection : (activeBrand === 'All' ? 'Full Catalog' : activeBrand)}
                <span className="ml-3 text-sm font-normal text-brand-primary/40">({filteredProducts.length} items)</span>
              </h1>
              
              <div className="relative max-w-md w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/30" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by name or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-black/5 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl p-4 border border-black/5 hover:shadow-xl transition-all group"
                >
                  <Link to={`/product/${product.id}`} className="block aspect-square rounded-xl overflow-hidden bg-stone-50 mb-4">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="px-2">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-bold text-brand-primary mb-1 line-clamp-2 hover:text-brand-accent transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-[10px] text-brand-primary/40 uppercase tracking-widest mb-4">SKU: {product.sku}</p>
                    
                    <div className="flex items-center space-x-2">
                      <Link 
                        to={`/product/${product.id}`}
                        className="flex-1 py-2.5 bg-brand-primary text-white rounded-full text-xs font-bold text-center hover:bg-brand-primary/90 transition-all"
                      >
                        View Details
                      </Link>
                      <button className="p-2.5 border border-black/10 rounded-full hover:bg-stone-50 transition-colors text-brand-primary/60">
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-stone-100 rounded-full mb-4">
                  <Search size={24} className="text-brand-primary/20" />
                </div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-brand-primary/60">Try adjusting your search or category filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
