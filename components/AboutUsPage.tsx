import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, CheckCircle2 } from 'lucide-react';
import { COMPANY_STATS } from '../constants';

const AboutUsPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Header Section */}
      <div className="bg-moteur-950 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-600/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black mb-6 tracking-tight"
          >
            About Moteur
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-moteur-100 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Driven by 27+ years of expertise. Built on the foundation of Quality and Equality.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        
        {/* History & Origin */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
            <div className="text-center mb-12">
                <h2 className="text-4xl font-display font-black text-slate-900">Our Origins</h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-moteur-500 to-accent-500 mx-auto mt-6 rounded-full"></div>
            </div>
            <div className="prose prose-lg md:prose-xl mx-auto text-slate-600 text-center max-w-4xl leading-relaxed">
                <p className="mb-8">
                    Established in <strong className="text-slate-900">2018</strong>, Moteur Technologies embarked on a journey to redefine the lubricant industry in India. Headquartered in the strategic industrial hub of <strong className="text-slate-900">Bhiwadi, Rajasthan</strong>, we started with a clear objective: to bridge the gap between premium OEM-quality performance and accessible market pricing.
                </p>
                <p>
                    From our humble beginnings, we have scaled our operations to include a state-of-the-art <strong className="text-slate-900">4,000 sq. ft. manufacturing facility</strong> equipped with advanced blending, filling, and packaging lines. Today, we are proud to serve over <strong className="text-slate-900">82 distributors</strong> across North, Central, and West India, while rapidly expanding our footprint into global markets including Asia, Africa, and the Middle East.
                </p>
            </div>
        </motion.div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-12 rounded-[2.5rem] border border-slate-100 relative overflow-hidden group hover:shadow-2xl hover:shadow-moteur-900/5 transition-all duration-500"
            >
                <div className="absolute top-0 right-0 w-40 h-40 bg-moteur-200/20 rounded-bl-full -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-125"></div>
                <div className="w-16 h-16 bg-moteur-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-moteur-600/30">
                    <Target className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900 mb-6">
                    Our Mission
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                    To engineer and deliver high-performance lubricants that extend the life of machinery and vehicles. We aim to become <strong className="text-slate-900">India's 3rd largest lubricant exporter</strong> by maintaining rigorous quality standards and fostering transparent, growth-oriented partnerships with our distributors and customers.
                </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-12 rounded-[2.5rem] border border-slate-100 relative overflow-hidden group hover:shadow-2xl hover:shadow-accent-900/5 transition-all duration-500"
            >
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent-200/20 rounded-bl-full -mr-10 -mt-10 transition-transform duration-500 group-hover:scale-125"></div>
                <div className="w-16 h-16 bg-accent-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-accent-600/30">
                    <Eye className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900 mb-6">
                    Our Vision
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                    <strong className="text-slate-900">"Grow with Quality and Equality."</strong> We envision a future where reliability and fairness are the cornerstones of business. We strive to create an ecosystem where every stakeholder—from the manufacturer to the end-user—grows together through trust, excellence, and shared success.
                </p>
            </motion.div>
        </div>

        {/* Founder Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden mb-24"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-moteur-950 text-white p-12 lg:p-16 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-accent-600/10 opacity-20"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-moteur-600 rounded-full blur-3xl opacity-30"></div>
                    <div className="relative z-10">
                        <h3 className="text-accent-400 font-bold uppercase tracking-widest mb-4 text-sm">Leadership</h3>
                        <h2 className="text-5xl font-display font-black mb-8 leading-tight">The Driving Force</h2>
                        <p className="text-moteur-100 text-xl mb-12 font-light italic border-l-4 border-accent-500 pl-6">
                            "Quality is not just a standard; it is the respect we pay to our customers' machinery."
                        </p>
                        <div>
                            <p className="font-bold text-2xl mb-1">Mr. Puneet Tayal</p>
                            <p className="text-accent-400 font-medium tracking-wide uppercase text-sm">Founder & CEO</p>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-7 p-12 lg:p-16 flex flex-col justify-center bg-slate-50">
                    <h3 className="text-3xl font-display font-black text-slate-900 mb-6">27+ Years of Industry Mastery</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                        Mr. Tayal is a veteran in the lubricant industry, bringing over nearly three decades of hands-on experience and strategic insight. His career is marked by tenure at some of the world's most prestigious petrochemical companies:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                        {["Valvoline Cummins Ltd.", "ExxonMobil Lubricants", "Stanvac Chemicals", "Industrial Expertise"].map((item, i) => (
                             <li key={i} className="flex items-center text-slate-800 font-bold p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                                <CheckCircle2 className="w-5 h-5 text-accent-500 mr-3 flex-shrink-0" />
                                {item}
                             </li>
                        ))}
                    </ul>
                    <p className="text-slate-500 text-base italic leading-relaxed">
                        His deep understanding of chemical formulations and market dynamics ensures that Moteur Technologies delivers products that stand toe-to-toe with global giants.
                    </p>
                </div>
            </div>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
             {COMPANY_STATS.map((stat, index) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  key={index} 
                  className="text-center p-8 bg-white rounded-3xl border border-slate-100 hover:border-accent-200 hover:shadow-xl transition-all duration-300 group"
                >
                    <div className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-3 group-hover:text-moteur-600 transition-colors">
                        {stat.value}
                    </div>
                    <div className="text-sm font-bold text-accent-600 uppercase tracking-widest mb-3">
                        {stat.label}
                    </div>
                    <div className="text-sm text-slate-500 leading-relaxed">
                        {stat.description}
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default AboutUsPage;