import React from 'react';
import { motion } from 'motion/react';
import { Globe, TrendingUp, MapPin, Navigation } from 'lucide-react';

const GlobalPresence: React.FC = () => {
  // Exact coordinates from the provided link: 28°09'12.5"N 76°53'03.3"E
  const mapLink = "https://www.google.com/maps/place/28%C2%B009'12.5%22N+76%C2%B053'03.3%22E/@28.153469,76.8816871,17z/data=!3m1!4b1!4m4!3m3!8m2!3d28.153469!4d76.884262?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoASAFQAw%3D%3D";
  
  // Embed URL centered on the same coordinates
  const embedUrl = "https://maps.google.com/maps?q=28.153469,76.884262&hl=en&z=17&output=embed";

  return (
    <section id="global" className="py-24 bg-moteur-950 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-moteur-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
                <h2 className="text-accent-500 font-bold uppercase tracking-wider mb-2">Expanding Market Reach</h2>
                <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 leading-tight">
                    Strong Domestic Presence & Growing Exports
                </h3>
                <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                    With over 82 active distributors across North, Central, and West India, we are solidifying our domestic footprint.
                </p>
                <div className="space-y-8">
                    <div className="flex items-start group">
                        <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-moteur-800 flex items-center justify-center border border-moteur-700 group-hover:bg-moteur-700 group-hover:border-moteur-600 transition-colors duration-300">
                             <Globe className="w-6 h-6 text-accent-400" />
                        </div>
                        <div className="ml-5">
                            <h4 className="text-xl font-bold text-white mb-1">Target Export Markets</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Expanding into Asia, Africa, and the Middle East with robust logistics and supply chain capabilities.</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start group">
                         <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-moteur-800 flex items-center justify-center border border-moteur-700 group-hover:bg-moteur-700 group-hover:border-moteur-600 transition-colors duration-300">
                             <TrendingUp className="w-6 h-6 text-accent-400" />
                        </div>
                        <div className="ml-5">
                            <h4 className="text-xl font-bold text-white mb-1">Future Goal</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Aiming to build a network of 500+ distributors and become India's 3rd largest lubricant exporter.</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 relative"
            >
                <a 
                  href={mapLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block group relative aspect-[16/9] w-full bg-slate-100 rounded-[2rem] border border-slate-700/50 hover:border-accent-500 overflow-hidden shadow-2xl transition-all duration-500 transform hover:scale-[1.02]"
                  aria-label="View Headquarters on Google Maps"
                >
                    {/* Live Google Map Embed */}
                    <div className="w-full h-full pointer-events-none">
                      <iframe
                        title="Moteur Headquarters Map"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        scrolling="no"
                        marginHeight={0}
                        marginWidth={0}
                        src={embedUrl}
                        className="w-full h-full"
                      ></iframe>
                    </div>
                    
                    {/* Overlay to ensure clickability and styling */}
                    <div className="absolute inset-0 bg-moteur-950/10 group-hover:bg-transparent transition-colors duration-500"></div>

                    {/* "Open in Maps" Badge */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100 flex items-center gap-2">
                        <Navigation className="w-5 h-5 text-accent-600" />
                        <span className="text-slate-900 font-bold text-sm uppercase tracking-wide">
                            Open Navigation
                        </span>
                    </div>

                    {/* Location Card Overlay */}
                    <div className="absolute bottom-6 left-6 bg-slate-900/95 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-700 shadow-2xl z-10 max-w-[80%] group-hover:translate-y-2 group-hover:opacity-0 transition-all duration-500">
                        <div className="flex items-center gap-4">
                            <div className="bg-accent-500 p-2.5 rounded-xl animate-pulse flex-shrink-0 shadow-lg shadow-accent-500/30">
                                <MapPin className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-accent-400 font-bold uppercase tracking-widest mb-1">Headquarters</p>
                                <p className="text-white font-bold text-lg leading-none">Bhiwadi, Rajasthan</p>
                            </div>
                        </div>
                    </div>
                </a>
            </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GlobalPresence;