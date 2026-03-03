import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from 'react-use-cart';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const {
    isEmpty,
    items,
    cartTotal,
    updateItemQuantity,
    removeItem,
    totalItems
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#fdfcf8] z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-stone-200 flex justify-between items-center">
              <h2 className="text-2xl font-serif font-bold text-stone-900">Your Bag ({totalItems})</h2>
              <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-stone-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {isEmpty ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-stone-400" />
                  </div>
                  <div>
                    <p className="text-xl font-medium text-stone-900">Your bag is empty</p>
                    <p className="text-stone-500 mt-1">Add some Miami sunshine to your bag!</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="bg-lime-700 text-white px-8 py-3 rounded-full font-medium hover:bg-lime-800 transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="w-24 h-24 flex-shrink-0 bg-stone-100 rounded-xl overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="font-medium text-stone-900">{item.name}</h3>
                            <p className="font-medium text-stone-900">${(item.price * (item.quantity || 1)).toFixed(2)}</p>
                          </div>
                          <p className="text-sm text-stone-500">{item.size}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-stone-200 rounded-full px-2 py-1">
                            <button 
                              onClick={() => updateItemQuantity(item.id, (item.quantity || 1) - 1)}
                              className="p-1 hover:text-lime-700"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-3 font-medium min-w-[2rem] text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateItemQuantity(item.id, (item.quantity || 1) + 1)}
                              className="p-1 hover:text-lime-700"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-stone-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!isEmpty && (
              <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-4">
                <div className="flex justify-between items-center text-lg font-medium">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="text-stone-900">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-sm text-stone-500">Shipping and taxes calculated at checkout.</p>
                <button className="w-full bg-lime-700 text-white py-4 rounded-full font-bold text-lg hover:bg-lime-800 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
