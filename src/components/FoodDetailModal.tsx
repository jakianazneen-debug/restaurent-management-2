import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Flame, Star, ShoppingCart, Minus, Plus, Leaf, Beef } from 'lucide-react';
import { useState } from 'react';
import { FoodItem } from '../store/useStore';
import { useCartStore } from '../store/useStore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  food: FoodItem | null;
}

export default function FoodDetailModal({ isOpen, onClose, food }: Props) {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addToCart);

  if (!food) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(food);
    }
    onClose();
    setQuantity(1);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Header */}
            <div className="relative">
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Category Badge */}
              <span className="absolute top-4 left-4 px-4 py-1 bg-white/90 backdrop-blur rounded-full text-sm font-medium text-gray-800">
                {food.category}
              </span>

              {/* Veg/Non-Veg Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-white/90 backdrop-blur rounded-full">
                {food.isVeg ? (
                  <>
                    <Leaf className="text-green-500" size={16} />
                    <span className="text-sm font-medium text-green-600">Veg</span>
                  </>
                ) : (
                  <>
                    <Beef className="text-red-500" size={16} />
                    <span className="text-sm font-medium text-red-600">Non-Veg</span>
                  </>
                )}
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute bottom-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition-colors"
              >
                <X className="text-gray-800" size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Title & Rating */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">{food.name}</h2>
                  <p className="text-gray-500">{food.desc}</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  <span className="font-semibold text-gray-800">{food.rating}</span>
                  <span className="text-gray-500 text-sm">({food.reviews})</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {food.fullDesc}
              </p>

              {/* Info Cards */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-orange-50 rounded-2xl p-4 text-center">
                  <Clock className="text-orange-500 mx-auto mb-2" size={24} />
                  <p className="text-xs text-gray-500">Prep Time</p>
                  <p className="font-semibold text-gray-800">{food.prepTime}</p>
                </div>
                <div className="bg-orange-50 rounded-2xl p-4 text-center">
                  <Flame className="text-orange-500 mx-auto mb-2" size={24} />
                  <p className="text-xs text-gray-500">Calories</p>
                  <p className="font-semibold text-gray-800">{food.calories} cal</p>
                </div>
                <div className="bg-orange-50 rounded-2xl p-4 text-center">
                  <Star className="text-orange-500 mx-auto mb-2" size={24} />
                  <p className="text-xs text-gray-500">Rating</p>
                  <p className="font-semibold text-gray-800">{food.rating}/5</p>
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {food.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="text-3xl font-bold text-orange-500">${food.price}</p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-2 py-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-semibold w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <ShoppingCart size={20} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
