import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from 'react-use-cart';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdfcf8]/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-3xl font-serif font-bold tracking-tight text-lime-900">
              LIMORENA
            </h1>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#products" className="text-stone-600 hover:text-lime-700 font-medium transition-colors">Shop</a>
            <a href="#ingredients" className="text-stone-600 hover:text-lime-700 font-medium transition-colors">Ingredients</a>
            <a href="#about" className="text-stone-600 hover:text-lime-700 font-medium transition-colors">Our Story</a>
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-stone-600 hover:text-lime-700 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-lime-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-stone-600"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-lime-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-stone-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#fdfcf8] border-b border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-stone-800">Shop</a>
              <a href="#ingredients" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-stone-800">Ingredients</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-stone-800">Our Story</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
