
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Package, Truck, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { OrderStatus } from '../../types';

const BuyerOrders: React.FC = () => {
  const { user } = useAuth();
  const { orders } = useData();

  const myOrders = orders.filter(o => o.buyerId === user?.id);

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return <Clock className="text-amber-500" size={16} />;
      case OrderStatus.PROCESSING: return <Package className="text-blue-500" size={16} />;
      case OrderStatus.SHIPPED: return <Truck className="text-indigo-500" size={16} />;
      case OrderStatus.DELIVERED: return <CheckCircle2 className="text-green-500" size={16} />;
      case OrderStatus.CANCELLED: return <AlertCircle className="text-red-500" size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      {myOrders.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-3xl border">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold">No orders found</h3>
          <p className="text-gray-500">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap justify-between items-center gap-4">
                <div className="flex space-x-6">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Order ID</p>
                    <p className="font-mono text-sm">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Date</p>
                    <p className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Total</p>
                    <p className="text-sm font-bold text-gray-900">${order.totalAmount}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 bg-white border px-3 py-1 rounded-full">
                  {getStatusIcon(order.status)}
                  <span className="text-xs font-bold uppercase tracking-wider">{order.status}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <img src={item.product.images[0]} className="w-16 h-16 object-cover rounded-xl" />
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm">{item.product.name}</h4>
                        <p className="text-xs text-gray-500">{item.variant.name} • Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">${item.variant.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {order.status === OrderStatus.SHIPPED && order.trackingNumber && (
                  <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Truck className="text-indigo-600" />
                      <div>
                        <p className="text-xs font-bold text-indigo-900 uppercase">Tracking Number</p>
                        <p className="text-sm font-mono text-indigo-700">{order.trackingNumber}</p>
                      </div>
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold">Track Shipment</button>
                  </div>
                )}
                {order.status === OrderStatus.PENDING && (
                  <div className="mt-6 flex justify-end space-x-4">
                    <button className="text-xs font-bold text-red-600 hover:underline">Cancel Order</button>
                    <button className="text-xs font-bold text-indigo-600 hover:underline">Modify Shipping</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyerOrders;
