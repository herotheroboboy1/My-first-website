import React, { useState } from 'react';
import { X, Star, Clock, Flame, ShoppingBag, Plus, Minus, Check } from 'lucide-react';
import { MenuItem } from '../types';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, notes?: string) => void;
  currentCartQty: number;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
  currentCartQty
}) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(currentCartQty > 0 ? currentCartQty : 1);
  const [notes, setNotes] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAdd = () => {
    onAddToCart(item, quantity, notes.trim() ? notes : undefined);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#181818] border border-[#F5B82E]/40 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header Image */}
        <div className="relative h-60 w-full overflow-hidden bg-black shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/60" />

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-[#E62429] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Veg badge & category */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <div className="p-1.5 rounded bg-black/70 backdrop-blur-sm border border-gray-700">
              <div className="w-3.5 h-3.5 border-2 border-emerald-500 flex items-center justify-center p-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-[#E62429] text-white text-[11px] font-condensed tracking-wider uppercase font-bold">
              {item.category}
            </span>
            {item.badge && (
              <span className="px-2 py-0.5 rounded bg-[#F5B82E] text-black text-[11px] font-condensed font-bold uppercase">
                {item.badge}
              </span>
            )}
          </div>

          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="font-superhero text-3xl sm:text-4xl text-white tracking-wide drop-shadow-md">
              {item.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Metadata Row: Rating, Prep Time, Spice level */}
          <div className="flex items-center gap-4 text-xs text-gray-300 pb-3 border-b border-gray-800">
            <div className="flex items-center gap-1 text-[#F5B82E]">
              <Star className="w-4 h-4 fill-[#F5B82E]" />
              <span className="font-bold">{item.rating}</span>
              <span className="text-gray-500">({item.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-1 text-gray-400">
              <Clock className="w-3.5 h-3.5 text-[#F5B82E]" />
              <span>{item.preparationTime}</span>
            </div>

            {item.spicyLevel !== undefined && (
              <div className="flex items-center gap-0.5 text-xs text-red-400">
                <Flame className="w-3.5 h-3.5" />
                <span>
                  {item.spicyLevel === 0 ? 'Mild' : item.spicyLevel === 1 ? 'Medium Spice' : item.spicyLevel === 2 ? 'Super Spicy' : 'Fiery Inferno'}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs uppercase font-condensed tracking-wider text-gray-400 font-bold mb-1">
              Flavor Profile
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Ingredients list if present */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div>
              <h4 className="text-xs uppercase font-condensed tracking-wider text-gray-400 font-bold mb-2">
                Heroic Ingredients
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {item.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded bg-[#242424] text-gray-300 border border-gray-700/80"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Special Cooking Notes / Instructions */}
          <div>
            <label className="text-xs uppercase font-condensed tracking-wider text-gray-400 font-bold block mb-1.5">
              Special Instructions (e.g., extra spicy, no onion)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell our chef your preferences..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#141414] border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
            />
          </div>
        </div>

        {/* Footer with Quantity & Add Button */}
        <div className="p-4 sm:p-5 bg-[#121212] border-t border-gray-800 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Total Price</div>
            <div className="flex items-baseline gap-2">
              <span className="font-superhero text-3xl text-[#F5B82E] font-bold">
                ₹{item.price * quantity}
              </span>
              {item.originalPrice && (
                <span className="text-xs text-gray-500 line-through">
                  ₹{item.originalPrice * quantity}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quantity Controls */}
            <div className="flex items-center bg-[#202020] border border-gray-700 rounded-md">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-l transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-3 text-sm font-bold text-white min-w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
                className="p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-r transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={handleAdd}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-md font-condensed text-base font-bold uppercase tracking-wider transition-all transform active:scale-95 shadow-lg ${
                addedSuccess
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-[#E62429] to-[#bf181d] hover:from-[#ff2b31] hover:to-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.4)]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Tray</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
