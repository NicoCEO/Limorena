import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-serif font-bold text-white mb-6 tracking-tight">LIMORENA</h2>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Artisan limeade crafted in the heart of Miami. Bringing you the pure taste of Florida sunshine in every bottle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-lime-400 transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-lime-400 transition-colors"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:text-lime-400 transition-colors"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Shop</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Original Limeade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">6-Pack Bundles</a></li>
              <li><a href="#" className="hover:text-white transition-colors">12-Pack Bundles</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscription</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Company</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ingredients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h3>
            <p className="text-stone-400 mb-4 text-sm">Join our list for Miami vibes and exclusive offers.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-stone-800 border border-stone-700 rounded-full px-4 py-3 text-white focus:outline-none focus:border-lime-500 transition-colors"
              />
              <button className="w-full bg-lime-700 text-white py-3 rounded-full font-bold hover:bg-lime-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-lime-600" />
            <span>Miami, Florida, USA</span>
          </div>
          <p>© 2026 Limorena Artisan Limeade. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
