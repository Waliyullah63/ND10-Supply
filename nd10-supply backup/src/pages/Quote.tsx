import React from 'react';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle2, Truck, Package, FileText } from 'lucide-react';

export const Quote = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-stone-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-3xl shadow-xl text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Quote Request Sent</h2>
          <p className="text-brand-primary/60 mb-8">
            Thank you for your request. Our Division 10 specialists will review your requirements 
            and provide a competitive quote within 24 business hours.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full py-4 bg-brand-primary text-white font-bold rounded-full hover:bg-brand-primary/90 transition-all"
          >
            Back to Catalog
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Request a Project Quote</h1>
          <p className="text-brand-primary/60 max-w-2xl mx-auto">
            Fill out the form below with your project details and product requirements. 
            For large hardware schedules, you can also email us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-black/5">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Full Name</label>
                    <input required type="text" className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Company Name</label>
                    <input required type="text" className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="Construction Co." />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Email Address</label>
                    <input required type="email" className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Phone Number</label>
                    <input required type="tel" className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="(555) 000-0000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Project Name & Location</label>
                  <input required type="text" className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="City Center Plaza - Austin, TX" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Product Requirements / Hardware Schedule</label>
                  <textarea 
                    required 
                    rows={6} 
                    className="w-full px-6 py-4 bg-stone-50 border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all resize-none" 
                    placeholder="Please list the Bobrick model numbers and quantities needed, or paste your hardware schedule here..."
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Upload Plans / Blueprints (PDF, JPG, PNG)</label>
                  <div className="relative group">
                    <input 
                      type="file" 
                      multiple 
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="w-full px-6 py-8 bg-stone-50 border-2 border-dashed border-black/10 rounded-2xl flex flex-col items-center justify-center space-y-2 group-hover:border-brand-accent/50 transition-all">
                      <div className="p-3 bg-white rounded-full shadow-sm">
                        <FileText size={24} className="text-brand-accent" />
                      </div>
                      <p className="text-sm font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-brand-primary/40">PDF, JPG, or PNG up to 20MB</p>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-primary text-white font-bold rounded-full flex items-center justify-center space-x-3 hover:bg-brand-primary/90 transition-all shadow-lg"
                >
                  <span>Submit Quote Request</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-brand-primary text-white p-10 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold mb-6">Why ND10 Supply?</h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg"><Clock size={20} className="text-brand-accent" /></div>
                  <div>
                    <h4 className="font-bold text-sm">Fast Turnaround</h4>
                    <p className="text-xs text-white/60 mt-1">Quotes delivered within 24 hours.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg"><Truck size={20} className="text-brand-accent" /></div>
                  <div>
                    <h4 className="font-bold text-sm">Direct Shipping</h4>
                    <p className="text-xs text-white/60 mt-1">We ship directly to your job site nationwide.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg"><Package size={20} className="text-brand-accent" /></div>
                  <div>
                    <h4 className="font-bold text-sm">Bulk Pricing</h4>
                    <p className="text-xs text-white/60 mt-1">Competitive volume discounts for large projects.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-3xl border border-black/5">
              <h3 className="text-lg font-bold mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone size={20} className="text-brand-accent" />
                  <span className="text-sm font-medium">(800) 555-ND10</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail size={20} className="text-brand-accent" />
                  <span className="text-sm font-medium">sales@nd10supply.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin size={20} className="text-brand-accent" />
                  <span className="text-sm font-medium">Headquarters: Houston, TX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
