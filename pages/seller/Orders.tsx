
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ShoppingBag, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { OrderStatus } from '../../types';

const SellerOrders: React.FC = () => {
  const { user } = useAuth();
  const { orders, updateOrderStatus } = useData();

  const myOrders = orders.filter(o => o.sellerId === user?.id);

  const handleAction = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Manage Orders</h1>
        <p className="text-gray-500">Track and fulfill your customer orders.</p>
      </div>

      <div className="space-y-6">
        {myOrders.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl border text-gray-500">
            No orders found for your store.
          </div>
        ) : (
          myOrders.map(order => (
            <div key={order.id} className="bg-white rounded-3xl border shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap justify-between items-center">
                <div className="flex space-x-4">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Order ID</p>
                    <p className="text-sm font-bold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Customer</p>
                    <p className="text-sm font-medium">{order.buyerName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Total</p>
                    <p className="text-sm font-bold text-indigo-600">${order.totalAmount}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {order.status === OrderStatus.PENDING && (
                    <button 
                      onClick={() => handleAction(order.id, OrderStatus.PROCESSING)}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
                    >
                      Process Order
                    </button>
                  )}
                  {order.status === OrderStatus.PROCESSING && (
                    <button 
                      onClick={() => handleAction(order.id, OrderStatus.SHIPPED)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 transition"
                    >
                      Mark as Shipped
                    </button>
                  )}
                  {order.status === OrderStatus.SHIPPED && (
                    <button 
                      onClick={() => handleAction(order.id, OrderStatus.DELIVERED)}
                      className="bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-700 transition"
                    >
                      Confirm Delivery
                    </button>
                  )}
                  <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${
                    order.status === OrderStatus.DELIVERED ? 'bg-green-100 text-green-700' :
                    order.status === OrderStatus.CANCELLED ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl">
                      <div className="flex items-center space-x-3">
                        <img src={item.product.images[0]} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <p className="text-sm font-bold">{item.product.name}</p>
                          <p className="text-xs text-gray-500">{item.variant.name} • Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-bold text-sm">${item.variant.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SellerOrders;
