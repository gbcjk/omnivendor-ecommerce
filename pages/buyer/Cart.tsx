
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';

const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={48} className="text-gray-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our top products and find something you love!</p>
        <Link to="/" className="inline-flex items-center bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.variantId} className="flex flex-col sm:flex-row items-start sm:items-center bg-white p-6 rounded-2xl shadow-sm border space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                <img src={item.product.images[0]} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-lg">{item.product.name}</h3>
                <p className="text-sm text-gray-500 mb-2">Variant: {item.variant.name}</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border rounded-lg h-9">
                    <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="px-3 hover:bg-gray-50">-</button>
                    <span className="px-4 text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="px-3 hover:bg-gray-50">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.variantId)} className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <p className="font-bold text-xl">${item.variant.price * item.quantity}</p>
                <p className="text-xs text-gray-400">${item.variant.price} each</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="flex justify-between text-gray-600 border-b pb-4">
              <span>Tax (estimated)</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2">
              <span>Total</span>
              <span>${subtotal}</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-indigo-700 transition"
          >
            Proceed to Checkout <ArrowRight className="ml-2" size={20} />
          </button>
          <p className="text-xs text-gray-400 text-center mt-4">Safe & Secure Payment Processing</p>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
