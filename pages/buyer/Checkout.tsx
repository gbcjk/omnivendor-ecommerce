
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { MapPin, CreditCard, ShoppingBag, ShieldCheck, ChevronRight } from 'lucide-react';
import { Order, OrderStatus } from '../../types';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useData();

  const [address, setAddress] = useState('123 Modern St, Tech City, 90210');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('ONLINE');
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) return;
    setIsPlacing(true);
    await new Promise(r => setTimeout(r, 1500)); // Simulating processing

    // Group items by seller for multi-vendor ordering
    const sellers = Array.from(new Set(items.map(i => i.product.sellerId)));
    
    sellers.forEach(sellerId => {
      const sellerItems = items.filter(i => i.product.sellerId === sellerId);
      const totalAmount = sellerItems.reduce((sum, item) => sum + (item.variant.price * item.quantity), 0);
      
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        buyerId: user.id,
        buyerName: user.name,
        sellerId: sellerId,
        items: sellerItems,
        totalAmount: totalAmount,
        status: OrderStatus.PENDING,
        shippingAddress: address,
        paymentMethod: paymentMethod,
        createdAt: new Date().toISOString()
      };
      
      createOrder(newOrder);
    });

    clearCart();
    navigate('/order-success');
    setIsPlacing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <div className="space-y-6">
              {/* Shipping Address */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 font-bold">
                    <MapPin size={20} className="text-indigo-600" />
                    <span>Shipping Address</span>
                  </div>
                  <button className="text-sm text-indigo-600 font-semibold hover:underline">Edit</button>
                </div>
                <p className="text-gray-600">{user?.name}</p>
                <p className="text-gray-500 text-sm mt-1">{address}</p>
                <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <div className="flex items-center space-x-2 font-bold mb-6">
                  <CreditCard size={20} className="text-indigo-600" />
                  <span>Payment Method</span>
                </div>
                <div className="space-y-3">
                  <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${paymentMethod === 'ONLINE' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'ONLINE' ? 'border-indigo-600' : 'border-gray-300'}`}>
                        {paymentMethod === 'ONLINE' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>}
                      </div>
                      <span className="font-medium">Credit / Debit Card</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-8 h-5 bg-gray-200 rounded"></div>
                      <div className="w-8 h-5 bg-gray-200 rounded"></div>
                    </div>
                    <input type="radio" className="hidden" onChange={() => setPaymentMethod('ONLINE')} checked={paymentMethod === 'ONLINE'} />
                  </label>
                  <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition ${paymentMethod === 'COD' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'COD' ? 'border-indigo-600' : 'border-gray-300'}`}>
                        {paymentMethod === 'COD' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>}
                      </div>
                      <span className="font-medium">Cash on Delivery</span>
                    </div>
                    <input type="radio" className="hidden" onChange={() => setPaymentMethod('COD')} checked={paymentMethod === 'COD'} />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Review */}
        <div className="space-y-6">
          <div className="bg-gray-50 p-8 rounded-3xl border">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <ShoppingBag size={20} className="mr-2 text-indigo-600" />
              Your Order
            </h2>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2 no-scrollbar">
              {items.map((item) => (
                <div key={item.variantId} className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                  <div className="flex items-center space-x-3">
                    <img src={item.product.images[0]} className="w-12 h-12 object-cover rounded-lg" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 truncate w-32">{item.product.name}</p>
                      <p className="text-[10px] text-gray-400">Qty: {item.quantity} • {item.variant.name}</p>
                    </div>
                  </div>
                  <span className="font-bold text-sm">${item.variant.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-6 space-y-3">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-indigo-600 font-bold">
                <span>Total Amount</span>
                <span className="text-2xl">${subtotal}</span>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={isPlacing}
              className={`w-full mt-8 py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center ${
                isPlacing ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
              }`}
            >
              {isPlacing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Processing...
                </>
              ) : (
                <>Place Order Now</>
              )}
            </button>
            
            <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-gray-400">
              <ShieldCheck size={14} className="text-green-500" />
              <span>Encrypted payment processing & buyer protection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
