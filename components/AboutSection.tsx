import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award, Factory, Users, TrendingUp } from 'lucide-react';
import { COMPANY_STATS } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Vision Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center max-w-4xl mx-auto relative"
        >
          <Quote className="w-16 h-16 text-accent-500/20 mx-auto mb-6 transform -scale-x-100" />
          <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
            "Grow with Quality and Equality"
          </h2>
          <p className="text-slate-600 text-xl font-light leading-relaxed">
            Our vision commits to high-quality products and equitable business practices, driving sustainable growth and customer trust in global markets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-600 font-bold uppercase tracking-wider text-xs mb-6 border border-accent-100">
              <Award className="w-4 h-4" />
              Founder's Expertise
            </div>
            <h3 className="text-4xl font-display font-black text-slate-900 mb-8 leading-tight">
              Driving Growth Through Experience
            </h3>
            
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative overflow-hidden mb-10 group hover:shadow-lg transition-shadow duration-300">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-moteur-500 to-accent-500"></div>
              <p className="text-slate-900 font-bold text-xl mb-1">Mr. Puneet Tayal</p>
              <p className="text-accent-600 font-semibold text-sm mb-4 uppercase tracking-wide">
                27+ Years Industry Experience
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                With a rich history holding key roles at global brands like <strong className="text-slate-900">Valvoline, ExxonMobil, and Stanvac Chemicals</strong>, Mr. Tayal brings extensive industry knowledge that empowers our strategic market leadership.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-moteur-50 flex items-center justify-center flex-shrink-0">
                <Factory className="w-6 h-6 text-moteur-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Robust Manufacturing Capability</h4>
                <p className="text-slate-600 leading-relaxed">
                  Located in the strategic industrial zone of <strong className="text-slate-900">Bhiwadi, Rajasthan</strong>, our 4,000 sq. ft. advanced plant is equipped with blending, filling, and packaging units. We are ISO-compliant and actively pursuing international certifications.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats Only */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 flex flex-col justify-center relative"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-moteur-100 to-accent-50 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
             <div className="grid grid-cols-2 gap-6 p-8 bg-white rounded-[3rem] shadow-xl border border-slate-100">
               <div className="bg-moteur-50 p-8 rounded-3xl text-center border border-moteur-100/50 group hover:bg-moteur-600 transition-colors duration-300">
                 <Users className="w-8 h-8 text-moteur-500 mx-auto mb-4 group-hover:text-moteur-200 transition-colors" />
                 <div className="text-5xl font-black text-moteur-600 mb-2 group-hover:text-white transition-colors">82+</div>
                 <div className="text-sm font-bold text-slate-700 uppercase tracking-wider group-hover:text-moteur-100 transition-colors">Distributors</div>
               </div>
               <div className="bg-accent-50 p-8 rounded-3xl text-center border border-accent-100/50 group hover:bg-accent-600 transition-colors duration-300">
                 <TrendingUp className="w-8 h-8 text-accent-500 mx-auto mb-4 group-hover:text-accent-200 transition-colors" />
                 <div className="text-5xl font-black text-accent-600 mb-2 group-hover:text-white transition-colors">3rd</div>
                 <div className="text-sm font-bold text-slate-700 uppercase tracking-wider group-hover:text-accent-100 transition-colors">Target Rank</div>
               </div>
             </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-100 pt-16"
        >
          {COMPANY_STATS.map((stat, index) => (
            <div key={index} className="text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-3 group-hover:text-moteur-600 transition-colors">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-accent-600 uppercase tracking-widest mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-slate-500 max-w-[180px] mx-auto leading-relaxed">
                {stat.description}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;