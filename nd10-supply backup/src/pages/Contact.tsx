import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export const Contact = () => {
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
          <h2 className="text-3xl font-bold mb-4">Message Received</h2>
          <p className="text-brand-primary/60 mb-8">
            Thank you for reaching out. A member of our sales or support team will 
            get back to you shortly.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full py-4 bg-brand-primary text-white font-bold rounded-full hover:bg-brand-primary/90 transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-stone-50 py-24 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Contact Our Team</h1>
          <p className="text-brand-primary/60 max-w-2xl mx-auto text-lg">
            Whether you have a technical question about a Bobrick product or need 
            assistance with a large project order, we're here to help.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-10">Get in Touch</h2>
              <div className="space-y-12">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-stone-100 rounded-2xl text-brand-accent">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Call Us</h4>
                    <p className="text-brand-primary/60 mb-2">Toll-free sales and support line.</p>
                    <a href="tel:1234567890" className="text-xl font-bold hover:text-brand-accent transition-colors">(800) 555-ND10</a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-stone-100 rounded-2xl text-brand-accent">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Email Us</h4>
                    <p className="text-brand-primary/60 mb-2">Send us your submittals or inquiries.</p>
                    <a href="mailto:sales@nd10supply.com" className="text-xl font-bold hover:text-brand-accent transition-colors">sales@nd10supply.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-stone-100 rounded-2xl text-brand-accent">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Office Location</h4>
                    <p className="text-brand-primary/60 mb-2">Serving general contractors nationwide.</p>
                    <p className="text-xl font-bold">Houston, Texas Headquarters</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-stone-100 rounded-2xl text-brand-accent">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Business Hours</h4>
                    <p className="text-brand-primary/60 mb-2">Monday – Friday</p>
                    <p className="text-xl font-bold">8:00 AM – 5:00 PM CST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-stone-50 p-10 md:p-16 rounded-[3rem] border border-black/5">
              <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Your Name</label>
                  <input required type="text" className="w-full px-6 py-4 bg-white border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="Jane Smith" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Email Address</label>
                  <input required type="email" className="w-full px-6 py-4 bg-white border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="jane@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Subject</label>
                  <select className="w-full px-6 py-4 bg-white border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all">
                    <option>Product Inquiry</option>
                    <option>Order Status</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/50">Message</label>
                  <textarea required rows={5} className="w-full px-6 py-4 bg-white border border-black/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all resize-none" placeholder="How can we help you today?"></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-primary text-white font-bold rounded-full flex items-center justify-center space-x-3 hover:bg-brand-primary/90 transition-all shadow-lg"
                >
                  <span>Send Message</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
