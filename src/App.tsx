import React, { useState } from 'react';
import { CartProvider } from 'react-use-cart';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { Ingredients } from './components/Ingredients';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { motion } from 'motion/react';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#fdfcf8] selection:bg-lime-200 selection:text-lime-900">
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
        
        <main>
          <Hero />
          
          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-12 bg-lime-700 text-white overflow-hidden"
          >
            <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(10)].map((_, i) => (
                <span key={i} className="text-4xl md:text-6xl font-serif font-bold italic mx-8 uppercase tracking-tighter">
                  Miami Made • Artisan Limeade • Pure Refreshment • 100% Natural • 
                </span>
              ))}
            </div>
          </motion.section>

          <ProductSection />
          
          <Ingredients />

          <section id="about" className="py-24 bg-stone-900 text-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1506126279646-a697353d3166?auto=format&fit=crop&q=80&w=1920" 
                alt="Miami Beach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-3xl">
                <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                  Born in the <br /><span className="text-lime-400 italic">Magic City</span>
                </h2>
                <p className="text-xl text-stone-300 mb-8 leading-relaxed">
                  Limorena started in a small kitchen in Miami, Florida. Tired of "limeades" that were mostly high-fructose corn syrup and artificial coloring, we set out to create the perfect version of the drink we grew up with.
                </p>
                <p className="text-xl text-stone-300 mb-12 leading-relaxed">
                  Our recipe is simple: filtered water for purity, fresh limes for zest, and brown sugar for a deep, complex sweetness. It's the taste of a Miami afternoon, bottled for you to enjoy anywhere.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 rounded-full border-2 border-lime-400 p-1">
                    <img 
                      src="https://picsum.photos/seed/founder/200/200" 
                      alt="Founder" 
                      className="w-full h-full object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="text-lg font-bold">The Limorena Family</p>
                    <p className="text-lime-400 font-serif italic">Miami, FL</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 bg-lime-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl font-serif font-bold text-stone-900 mb-8">Follow the Sunshine</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd',
                  'https://images.unsplash.com/photo-1556679343-c7306c1976bc',
                  'https://images.unsplash.com/photo-1543648964-14ab2ca35a73',
                  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd'
                ].map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
                    <img 
                      src={`${img}?auto=format&fit=crop&q=80&w=600`} 
                      alt="Instagram feed" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <a 
                  href="#" 
                  className="inline-flex items-center space-x-2 text-lime-700 font-bold text-lg hover:text-lime-800 transition-colors"
                >
                  <span>@LimorenaMiami</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
}
