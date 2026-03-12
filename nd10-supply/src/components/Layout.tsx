import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Bobrick', path: '/shop' },
    { name: 'Brands', path: '/brands' },
    { name: 'Request a Quote', path: '/quote' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter leading-none">ND10 SUPPLY</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-60">National Division 10</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-accent ${
                  location.pathname === link.path ? 'text-brand-accent' : 'text-brand-primary/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/quote"
              className="flex items-center space-x-2 bg-brand-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-brand-primary/90 transition-all"
            >
              <ShoppingCart size={16} />
              <span>Quote Cart</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-primary p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-brand-primary border-b border-black/5"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/quote"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 px-3 py-4 text-base font-medium text-brand-accent"
              >
                <ShoppingCart size={20} />
                <span>Quote Cart</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex flex-col mb-6">
              <span className="text-2xl font-bold tracking-tighter leading-none">ND10 SUPPLY</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-60">National Division 10</span>
            </Link>
            <p className="text-white/60 max-w-md mb-8">
              Your nationwide partner for Division 10 commercial construction specialties. 
              Specializing in Bobrick restroom accessories and high-quality building materials 
              for general contractors.
            </p>
            <div className="flex space-x-6">
              <a href="tel:1234567890" className="flex items-center space-x-2 text-white/80 hover:text-brand-accent transition-colors">
                <Phone size={18} />
                <span>(800) 555-ND10</span>
              </a>
              <a href="mailto:sales@nd10supply.com" className="flex items-center space-x-2 text-white/80 hover:text-brand-accent transition-colors">
                <Mail size={18} />
                <span>sales@nd10supply.com</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop Bobrick</Link></li>
              <li><Link to="/brands" className="hover:text-white transition-colors">Brands</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Categories</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/shop?cat=Grab Bars" className="hover:text-white transition-colors">Grab Bars</Link></li>
              <li><Link to="/shop?cat=Towel Dispensers" className="hover:text-white transition-colors">Towel Dispensers</Link></li>
              <li><Link to="/shop?cat=Mirrors" className="hover:text-white transition-colors">Mirrors</Link></li>
              <li><Link to="/shop?cat=Soap Dispensers" className="hover:text-white transition-colors">Soap Dispensers</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
          <p>© 2026 ND10 Supply. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
