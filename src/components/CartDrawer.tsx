import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  ArrowRight,
  Send,
  Bike,
  Store,
  CheckCircle2,
  Clock,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { CartItem, OrderCustomerInfo } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { supabase } from '../lib/supabase';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    orderType: 'delivery',
    tableNumber: '',
    notes: '',
    paymentMethod: 'cod'
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Simulation Order Confirmed State
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    items: CartItem[];
    total: number;
    customer: OrderCustomerInfo;
    placedAt: string;
  } | null>(null);

  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Financial Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = appliedCoupon ? Math.round((subtotal * appliedCoupon.percent) / 100) : 0;
  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  // GST 5% on restaurant food in India
  const gst = Math.round(taxableSubtotal * 0.05);
  // Delivery fee: ₹40, or free if order > ₹499 or pickup
  const deliveryFee = orderType === 'pickup' || taxableSubtotal >= 499 || cart.length === 0 ? 0 : 40;
  const finalTotal = taxableSubtotal + gst + deliveryFee;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'HERO20') {
      setAppliedCoupon({ code: 'HERO20', percent: 20 });
    } else if (code === 'GOLDEN10' || code === 'SUPER10') {
      setAppliedCoupon({ code, percent: 10 });
    } else {
      setCouponError('Invalid promo code. Try HERO20 or GOLDEN10');
    }
  };

  const validateForm = () => {
    const newErrors: { name?: string; phone?: string; address?: string } = {};
    if (!customerInfo.name.trim()) newErrors.name = 'Please enter your name';
    if (!customerInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(customerInfo.phone.trim().replace(/\D/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (orderType === 'delivery' && !customerInfo.address.trim()) {
      newErrors.address = 'Delivery address in Agra is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveOrderToSupabase = async (orderId: string, channel: 'online' | 'whatsapp') => {
    if (!supabase) {
      throw new Error('Database connection is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
    }

    const { error } = await supabase.from('orders').insert([
      {
        order_code: orderId,
        customer_name: customerInfo.name.trim(),
        customer_phone: customerInfo.phone.trim(),
        order_type: orderType,
        order_channel: channel,
        delivery_address: orderType === 'delivery' ? customerInfo.address.trim() : null,
        landmark: orderType === 'delivery' ? (customerInfo.landmark?.trim() || null) : null,
        notes: customerInfo.notes?.trim() || null,
        items: cart.map((item) => ({
          itemId: item.itemId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          isVeg: item.isVeg,
          isCombo: Boolean(item.isCombo),
          customization: item.customization || null
        })),
        subtotal,
        discount_amount: discountAmount,
        coupon_code: appliedCoupon?.code || null,
        gst,
        delivery_fee: deliveryFee,
        total_amount: finalTotal,
        payment_method: customerInfo.paymentMethod || 'cod'
      }
    ]);

    if (error) {
      throw new Error(error.message || 'Failed to save your order. Please try again.');
    }
  };

  // Generate WhatsApp order URL & save order record to Supabase
  const handleWhatsAppOrder = async () => {
    if (!validateForm() || isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const orderId = `TGF-${Math.floor(100000 + Math.random() * 900000)}`;
      await saveOrderToSupabase(orderId, 'whatsapp');

      const itemsText = cart
        .map(
          (c, idx) =>
            `${idx + 1}. ${c.name} x ${c.quantity} = ₹${c.price * c.quantity}${
              c.customization ? ` (Notes: ${c.customization})` : ''
            }`
        )
        .join('\n');

      const message = `*NEW ORDER - THE GOLDEN FOOD AGRA* 🦸⚡
-----------------------------------------
*Order ID:* ${orderId}
*Customer Details:*
• Name: ${customerInfo.name}
• Phone: ${customerInfo.phone}
• Order Type: ${orderType === 'delivery' ? '🚀 Home Delivery' : '🏪 Café Pickup'}
${orderType === 'delivery' ? `• Address: ${customerInfo.address}${customerInfo.landmark ? ` (Landmark: ${customerInfo.landmark})` : ''}` : ''}
${customerInfo.notes ? `• Special Instructions: ${customerInfo.notes}` : ''}

-----------------------------------------
*Ordered Items:*
${itemsText}

-----------------------------------------
*Bill Breakdown:*
• Subtotal: ₹${subtotal}
${appliedCoupon ? `• Discount (${appliedCoupon.code}): -₹${discountAmount}\n` : ''}• GST (5%): ₹${gst}
• Delivery: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
*TOTAL AMOUNT: ₹${finalTotal}*
-----------------------------------------
Please confirm order preparation and dispatch ETA! Thank you!`;

      const encoded = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Instant In-App Order Submission & Supabase Persistence
  const handleSimulateOrder = async () => {
    if (!validateForm() || isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const orderId = `TGF-${Math.floor(100000 + Math.random() * 900000)}`;
      await saveOrderToSupabase(orderId, 'online');

      setConfirmedOrder({
        orderId,
        items: [...cart],
        total: finalTotal,
        customer: { ...customerInfo, orderType },
        placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      onClearCart();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit order.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-[#141414] border-l border-[#F5B82E]/30 text-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-gray-800 flex items-center justify-between bg-[#181818]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#E62429]/20 text-[#E62429]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-superhero text-2xl text-white tracking-wider leading-none">
                  YOUR HERO TRAY
                </h3>
                <span className="text-xs text-gray-400">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content or Order Confirmation */}
          {confirmedOrder ? (
            /* Order Confirmation Simulation Screen */
            <div className="p-6 overflow-y-auto flex-1 flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 animate-pulse mt-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <div className="text-xs font-condensed tracking-widest uppercase font-bold text-[#F5B82E] mb-1">
                  ORDER SUBMITTED TO THE KITCHEN
                </div>
                <h3 className="font-superhero text-4xl text-white tracking-wide">
                  MISSION ACCEPTED!
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Order ID: <strong className="text-white font-mono">{confirmedOrder.orderId}</strong> · Placed at {confirmedOrder.placedAt}
                </p>
              </div>

              {/* Order Tracking Timeline */}
              <div className="w-full bg-[#1b1b1b] p-4 rounded-xl border border-gray-800 text-left space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                  <div className="text-xs">
                    <span className="font-bold text-white block">Order Received</span>
                    <span className="text-gray-400 text-[11px]">Forwarded to The Golden Food kitchen, Agra</span>
                  </div>
                </div>
                <div className="ml-1.5 w-0.5 h-6 bg-emerald-500/50" />
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#F5B82E] animate-ping" />
                  <div className="text-xs">
                    <span className="font-bold text-[#F5B82E] block">Master Chefs Assembling</span>
                    <span className="text-gray-400 text-[11px]">Searing fresh patties &amp; baking pizza</span>
                  </div>
                </div>
                <div className="ml-1.5 w-0.5 h-6 bg-gray-700" />
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gray-600" />
                  <div className="text-xs">
                    <span className="font-bold text-gray-400 block">
                      {confirmedOrder.customer.orderType === 'delivery' ? 'Out for Superhero Delivery' : 'Ready for Counter Pickup'}
                    </span>
                    <span className="text-gray-500 text-[11px]">Estimated ETA: ~25-30 mins</span>
                  </div>
                </div>
              </div>

              {/* Summary Details */}
              <div className="w-full bg-[#181818] p-4 rounded-xl border border-gray-800 text-left text-xs space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Customer:</span>
                  <span className="text-white font-semibold">{confirmedOrder.customer.name} ({confirmedOrder.customer.phone})</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Total Amount Paid / COD:</span>
                  <span className="text-[#F5B82E] font-bold text-sm">₹{confirmedOrder.total}</span>
                </div>
              </div>

              <div className="w-full space-y-2 pt-2">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#222] hover:bg-[#282828] border border-gray-700 text-gray-200 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#E62429]" />
                  <span>Call Kitchen Hotline: {RESTAURANT_INFO.phone}</span>
                </a>

                <button
                  onClick={() => {
                    setConfirmedOrder(null);
                    onClose();
                  }}
                  className="w-full py-3 rounded-md bg-[#E62429] text-white font-condensed font-bold uppercase tracking-wider text-base hover:bg-[#c7181c]"
                >
                  Done &amp; Return to Menu
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            /* Empty Cart View */
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#1e1e1e] border border-gray-800 flex items-center justify-center text-gray-600">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h4 className="font-superhero text-3xl text-white tracking-wide">
                YOUR HERO TRAY IS EMPTY
              </h4>
              <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                Hunger is the villain today. Explore our burgers, pizzas, and superhero specials to assemble your meal!
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-md bg-[#F5B82E] text-black font-condensed font-bold uppercase tracking-wider text-sm hover:bg-[#ffd56b] shadow-md"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            /* Active Cart & Checkout Form */
            <div className="p-5 overflow-y-auto flex-1 space-y-6">
              
              {/* Order Mode Switcher */}
              <div className="grid grid-cols-2 p-1 rounded-lg bg-[#1c1c1c] border border-gray-800">
                <button
                  type="button"
                  onClick={() => {
                    setOrderType('delivery');
                    setCustomerInfo({ ...customerInfo, orderType: 'delivery' });
                  }}
                  className={`flex items-center justify-center gap-2 py-2 rounded-md text-xs font-condensed uppercase tracking-wider font-bold transition-all ${
                    orderType === 'delivery'
                      ? 'bg-[#E62429] text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Bike className="w-4 h-4" />
                  <span>Home Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOrderType('pickup');
                    setCustomerInfo({ ...customerInfo, orderType: 'pickup' });
                  }}
                  className={`flex items-center justify-center gap-2 py-2 rounded-md text-xs font-condensed uppercase tracking-wider font-bold transition-all ${
                    orderType === 'pickup'
                      ? 'bg-[#F5B82E] text-black shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  <span>Café Pickup</span>
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-400 font-condensed tracking-wider uppercase font-bold">
                  <span>Selected Dishes</span>
                  <button onClick={onClearCart} className="text-red-400 hover:underline">
                    Clear Tray
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-[#1c1c1c] border border-gray-800 flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover bg-black shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-condensed text-base font-bold text-white tracking-wide truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="text-gray-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-xs text-[#F5B82E] font-bold">
                        ₹{item.price} each
                      </div>

                      {item.customization && (
                        <div className="text-[10px] text-gray-400 italic truncate">
                          Note: {item.customization}
                        </div>
                      )}

                      {/* Quantity Modifier */}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center bg-[#252525] border border-gray-700 rounded">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 text-gray-300 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-white min-w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 text-gray-300 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-superhero text-lg text-white">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Input */}
              <div className="p-3.5 rounded-xl bg-[#181818] border border-gray-800">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon (e.g. HERO20)"
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#121212] border border-gray-700 text-xs text-white uppercase placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#F5B82E] hover:text-black text-xs font-bold uppercase transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div className="mt-2 text-xs text-emerald-400 flex items-center justify-between">
                    <span>Coupon {appliedCoupon.code} applied! ({appliedCoupon.percent}% OFF)</span>
                    <button
                      onClick={() => setAppliedCoupon(null)}
                      className="text-gray-400 hover:text-white text-[10px]"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {couponError && (
                  <div className="mt-1.5 text-xs text-red-400">{couponError}</div>
                )}
              </div>

              {/* Customer Details Form */}
              <div className="space-y-3 pt-2 border-t border-gray-800">
                <span className="text-xs font-condensed tracking-wider uppercase font-bold text-gray-300 block">
                  Customer &amp; Destination Details
                </span>

                <div>
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    placeholder="Your Full Name *"
                    className={`w-full px-3 py-2 rounded-lg bg-[#181818] border text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E] ${
                      errors.name ? 'border-red-500' : 'border-gray-800'
                    }`}
                  />
                  {errors.name && <span className="text-[10px] text-red-400">{errors.name}</span>}
                </div>

                <div>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="10-digit Phone Number * (e.g. 9876543210)"
                    className={`w-full px-3 py-2 rounded-lg bg-[#181818] border text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E] ${
                      errors.phone ? 'border-red-500' : 'border-gray-800'
                    }`}
                  />
                  {errors.phone && <span className="text-[10px] text-red-400">{errors.phone}</span>}
                </div>

                {orderType === 'delivery' && (
                  <>
                    <div>
                      <textarea
                        rows={2}
                        value={customerInfo.address}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                        placeholder="Complete Delivery Address in Agra (House/Flat No, Colony/Street) *"
                        className={`w-full px-3 py-2 rounded-lg bg-[#181818] border text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E] resize-none ${
                          errors.address ? 'border-red-500' : 'border-gray-800'
                        }`}
                      />
                      {errors.address && <span className="text-[10px] text-red-400">{errors.address}</span>}
                    </div>

                    <input
                      type="text"
                      value={customerInfo.landmark}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, landmark: e.target.value })}
                      placeholder="Nearest Landmark (e.g., Near Taj Nagri, Fatehabad Rd)"
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                    />
                  </>
                )}

                <input
                  type="text"
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  placeholder="Kitchen instructions (e.g. extra dip, napkins, less spicy)"
                  className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B82E]"
                />
              </div>

              {/* Bill Breakdown Summary */}
              <div className="p-4 rounded-xl bg-[#181818] border border-gray-800 text-xs space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">₹{subtotal}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-400">
                  <span>GST (5%)</span>
                  <span className="text-white font-medium">₹{gst}</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>

                {subtotal < 499 && orderType === 'delivery' && (
                  <div className="text-[10px] text-[#F5B82E]">
                    Add ₹{499 - subtotal} more for FREE delivery across Agra!
                  </div>
                )}

                <div className="pt-2 border-t border-gray-700 flex justify-between items-baseline">
                  <span className="font-condensed text-base font-bold uppercase text-white tracking-wider">
                    Total Payable
                  </span>
                  <span className="font-superhero text-3xl text-[#F5B82E] font-bold">
                    ₹{finalTotal}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Footer Checkout Buttons (Only if not in confirmed state) */}
          {!confirmedOrder && cart.length > 0 && (
            <div className="p-4 bg-[#181818] border-t border-gray-800 space-y-2.5">
              {submitError && (
                <div className="p-2.5 rounded-lg bg-red-950/60 border border-red-500/60 text-xs text-red-300">
                  {submitError}
                </div>
              )}

              {/* WhatsApp Fast Ordering (Required by Spec) */}
              <button
                onClick={handleWhatsAppOrder}
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-condensed text-base font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all transform active:scale-95"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>{isSubmitting ? 'SAVING ORDER...' : 'ORDER VIA WHATSAPP (9090909090)'}</span>
              </button>

              {/* Instant In-App Order Confirmation */}
              <button
                onClick={handleSimulateOrder}
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-md bg-gradient-to-r from-[#E62429] to-[#bf181d] hover:from-[#ff2b31] hover:to-[#E62429] disabled:opacity-60 disabled:cursor-not-allowed text-white font-condensed text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(230,36,41,0.3)] transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#F5B82E]" />
                <span>{isSubmitting ? 'Saving Order...' : 'Confirm Order Online & Track'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
