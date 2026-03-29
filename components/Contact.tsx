import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { COMPANY_DETAILS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    inquiryType: 'Product Inquiry',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Inquiry: ${formData.inquiryType} - ${formData.firstName} ${formData.lastName}`);
    const body = encodeURIComponent(`
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Inquiry Type: ${formData.inquiryType}

Message:
${formData.message}
    `);

    // Use default email client
    window.location.href = `mailto:Lubrigenindustriesbhiwadi@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
       {/* Header */}
      <div className="bg-moteur-950 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-600/20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-6xl font-display font-black mb-6 tracking-tight"
           >
             Get In Touch
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-moteur-100 max-w-2xl mx-auto text-xl font-light leading-relaxed"
           >
             Whether you're looking to become a distributor or need a custom lubrication solution, our team is ready to assist you.
           </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-moteur-50 rounded-bl-full -mr-8 -mt-8"></div>
                <h3 className="text-3xl font-display font-black text-slate-900 mb-10 relative z-10">Contact Information</h3>
                
                <div className="space-y-10 relative z-10">
                    <div className="flex items-start group">
                        <div className="w-14 h-14 rounded-2xl bg-moteur-50 flex items-center justify-center flex-shrink-0 text-moteur-600 group-hover:bg-moteur-600 group-hover:text-white transition-colors duration-300">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div className="ml-6">
                            <h4 className="text-sm font-bold text-accent-600 uppercase tracking-widest mb-1">Headquarters</h4>
                            <p className="text-lg text-slate-700 font-medium leading-relaxed">{COMPANY_DETAILS.address}</p>
                        </div>
                    </div>

                    <div className="flex items-start group">
                        <div className="w-14 h-14 rounded-2xl bg-moteur-50 flex items-center justify-center flex-shrink-0 text-moteur-600 group-hover:bg-moteur-600 group-hover:text-white transition-colors duration-300">
                             <Mail className="w-6 h-6" />
                        </div>
                        <div className="ml-6">
                            <h4 className="text-sm font-bold text-accent-600 uppercase tracking-widest mb-1">Email Us</h4>
                            <p className="text-lg text-slate-700 font-medium break-all">{COMPANY_DETAILS.email}</p>
                        </div>
                    </div>

                    <div className="flex items-start group">
                        <div className="w-14 h-14 rounded-2xl bg-moteur-50 flex items-center justify-center flex-shrink-0 text-moteur-600 group-hover:bg-moteur-600 group-hover:text-white transition-colors duration-300">
                             <Phone className="w-6 h-6" />
                        </div>
                        <div className="ml-6">
                            <h4 className="text-sm font-bold text-accent-600 uppercase tracking-widest mb-1">Call Us</h4>
                            <p className="text-lg text-slate-700 font-medium">{COMPANY_DETAILS.phone}</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Contact Form */}
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100"
             >
                <h3 className="text-3xl font-display font-black text-slate-900 mb-8">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">First Name</label>
                            <input 
                              type="text" 
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Last Name</label>
                            <input 
                              type="text" 
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all" 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Inquiry Type</label>
                        <select 
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all appearance-none"
                        >
                            <option value="Product Inquiry">Product Inquiry</option>
                            <option value="Distributorship">Distributorship</option>
                            <option value="Export / Bulk Order">Export / Bulk Order</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4} 
                          className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all resize-none"
                        ></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-moteur-600 text-white font-bold rounded-xl hover:bg-moteur-700 transition-colors shadow-lg shadow-moteur-600/20 flex items-center justify-center gap-2 group">
                        <span>Send Message</span>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;