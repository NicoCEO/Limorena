import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Leaf, Candy, CheckCircle2 } from 'lucide-react';

export const Ingredients: React.FC = () => {
  const ingredients = [
    {
      name: 'Filtered Water',
      description: 'Triple-filtered for absolute purity, ensuring the cleanest taste possible.',
      icon: Droplets,
      color: 'text-blue-500',
      bg: 'bg-blue-50'
    },
    {
      name: 'Fresh Limes',
      description: 'Hand-picked, sun-ripened limes squeezed daily for that vibrant citrus punch.',
      icon: Leaf,
      color: 'text-lime-600',
      bg: 'bg-lime-50'
    },
    {
      name: 'Brown Sugar',
      description: 'Premium unrefined brown sugar for a rich, caramel-like sweetness that white sugar can\'t match.',
      icon: Candy,
      color: 'text-amber-700',
      bg: 'bg-amber-50'
    }
  ];

  return (
    <section id="ingredients" className="py-24 bg-[#fdfcf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Only Three <br /><span className="text-lime-700 italic">Pure Ingredients</span></h2>
            <p className="text-xl text-stone-600 mb-10">
              We believe in radical transparency. No preservatives, no artificial colors, and no "natural flavors" that aren't actually natural.
            </p>
            
            <div className="space-y-8">
              {ingredients.map((ing, idx) => (
                <div key={idx} className="flex space-x-6">
                  <div className={`flex-shrink-0 w-16 h-16 ${ing.bg} rounded-2xl flex items-center justify-center`}>
                    <ing.icon className={`w-8 h-8 ${ing.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-stone-900 mb-2">{ing.name}</h3>
                    <p className="text-stone-600 leading-relaxed">{ing.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-stone-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-lime-600" />
                <span>Non-GMO</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-lime-600" />
                <span>Gluten Free</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-lime-600" />
                <span>Vegan</span>
              </div>
              <div className="flex items-center space-x-2 text-stone-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-lime-600" />
                <span>Miami Made</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=1200" 
                alt="Fresh Limes and Brown Sugar" 
                className="w-full h-full object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-lime-700 text-white p-8 rounded-full shadow-xl animate-bounce-slow">
              <div className="text-center">
                <p className="text-3xl font-serif font-bold">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest">Natural</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
