import React from 'react';
import { motion } from 'motion/react';
import { useCart } from 'react-use-cart';
import { ShoppingCart, Star } from 'lucide-react';
import { PRODUCTS } from '../constants';

export const ProductSection: React.FC = () => {
  const { addItem } = useCart();

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">Shop Limorena</h2>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Experience the perfect balance of tart and sweet. Hand-crafted in small batches for peak freshness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col h-full bg-[#fdfcf8] rounded-[2rem] overflow-hidden border border-stone-100 hover:border-lime-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-bold text-stone-800">4.9</span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-serif font-bold text-stone-900">{product.name}</h3>
                  <span className="text-xl font-bold text-lime-700">${product.price.toFixed(2)}</span>
                </div>
                <p className="text-stone-500 text-sm mb-4">{product.size}</p>
                <p className="text-stone-600 mb-8 flex-1">{product.description}</p>
                
                <button 
                  onClick={() => addItem(product)}
                  className="w-full inline-flex items-center justify-center bg-stone-900 text-white py-4 rounded-full font-bold hover:bg-lime-700 transition-colors group/btn"
                >
                  <ShoppingCart className="w-5 h-5 mr-2 group-hover/btn:scale-110 transition-transform" />
                  Add to Bag
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
