import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Truck, Bike, Settings, Droplet, Wrench, Factory, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const CategoryIcon: React.FC<{ category: Product['category'] }> = ({ category }) => {
  switch (category) {
    case 'diesel-oil': return <Truck className="w-8 h-8" />;
    case 'motorcycle-oil': return <Bike className="w-8 h-8" />;
    case 'gear-oil': return <Settings className="w-8 h-8" />;
    case 'coolant': return <Droplet className="w-8 h-8" />;
    case 'grease': return <Wrench className="w-8 h-8" />;
    case 'industrial': return <Factory className="w-8 h-8" />;
    default: return <Settings className="w-8 h-8" />;
  }
};

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | Product['category']>('all');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'motorcycle-oil', label: 'Motorcycle Oils' },
    { id: 'diesel-oil', label: 'Diesel / Heavy Duty' },
    { id: 'gear-oil', label: 'Gear & Transmission' },
    { id: 'coolant', label: 'Coolants' },
    { id: 'grease', label: 'Greases' },
    { id: 'industrial', label: 'Industrial' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-moteur-950 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-600 rounded-full blur-[120px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-moteur-600 rounded-full blur-[120px] opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-6xl font-display font-black mb-6 tracking-tight"
           >
             Our Product Catalog
           </motion.h1>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-slate-300 max-w-2xl mx-auto text-lg"
           >
             Moteur Technologies delivers high-performance lubricants designed for reliability, efficiency, and longevity across all applications.
           </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filter Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 ${
                activeCategory === cat.id
                  ? 'bg-accent-600 text-white shadow-lg shadow-accent-600/30 transform scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 hover:border-accent-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id} 
                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full relative overflow-hidden"
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-moteur-500 to-accent-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                <div className="flex justify-between items-start mb-8">
                   <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-moteur-600 group-hover:bg-moteur-600 group-hover:text-white transition-colors duration-500 shadow-sm">
                     <CategoryIcon category={product.category} />
                   </div>
                   <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-slate-200">
                     {product.category.replace('-', ' ')}
                   </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mb-4 font-display group-hover:text-moteur-600 transition-colors">
                  {product.name}
                </h2>
                
                <p className="text-slate-600 text-sm mb-8 flex-grow leading-relaxed">
                  {product.description}
                </p>
                
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 group-hover:border-moteur-100 transition-colors">
                    <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-accent-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                    ))}
                    </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;