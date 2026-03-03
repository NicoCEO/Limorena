import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Droplets, Leaf, Sun } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fdfcf8]">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lime-400 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-lime-200 blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-sm font-semibold mb-6">
              <Sun className="w-4 h-4" />
              <span>Made with Love in Miami, FL</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.9] text-stone-900 mb-8">
              Artisan <br />
              <span className="text-lime-700 italic">Limeade</span>
            </h1>
            <p className="text-xl text-stone-600 max-w-lg mb-10 leading-relaxed">
              Pure refreshment crafted with filtered water, fresh limes, and premium brown sugar. No artificial flavors, just Miami sunshine in a bottle.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="#products"
                className="inline-flex items-center justify-center bg-lime-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-lime-800 transition-all shadow-lg hover:shadow-xl group"
              >
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#ingredients"
                className="inline-flex items-center justify-center border border-stone-300 text-stone-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-stone-100 transition-all"
              >
                Our Ingredients
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-stone-200 pt-8">
              <div className="flex flex-col items-center sm:items-start">
                <Droplets className="w-6 h-6 text-lime-600 mb-2" />
                <span className="text-sm font-medium text-stone-500 uppercase tracking-wider">Filtered Water</span>
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <Leaf className="w-6 h-6 text-lime-600 mb-2" />
                <span className="text-sm font-medium text-stone-500 uppercase tracking-wider">Fresh Limes</span>
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <Sun className="w-6 h-6 text-lime-600 mb-2" />
                <span className="text-sm font-medium text-stone-500 uppercase tracking-wider">Brown Sugar</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[700px]">
              <img 
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=1200" 
                alt="Limorena Limeade" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-2xl font-serif italic">"The most refreshing drink in Miami"</p>
                <p className="text-sm font-medium uppercase tracking-widest mt-2 opacity-80">— Local Miami Daily</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-lime-300 rounded-full z-0 blur-2xl opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-lime-500 rounded-full z-0 blur-3xl opacity-30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
