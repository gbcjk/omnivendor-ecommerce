
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Package, ShoppingBag, DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react';

const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { orders, products } = useData();

  const myOrders = orders.filter(o => o.sellerId === user?.id);
  const myProducts = products.filter(p => p.sellerId === user?.id);
  const revenue = myOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Seller Dashboard</h1>
        <p className="text-gray-500">Welcome back, {user?.name}. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl border shadow-sm">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
            <DollarSign size={24} />
          </div>
          <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
          <h3 className="text-2xl font-bold">${revenue.toLocaleString()}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4">
            <ShoppingBag size={24} />
          </div>
          <p className="text-gray-500 text-sm font-medium">Total Orders</p>
          <h3 className="text-2xl font-bold">{myOrders.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4">
            <Package size={24} />
          </div>
          <p className="text-gray-500 text-sm font-medium">Total Products</p>
          <h3 className="text-2xl font-bold">{myProducts.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <TrendingUp size={24} />
          </div>
          <p className="text-gray-500 text-sm font-medium">Avg. Order Value</p>
          <h3 className="text-2xl font-bold">${myOrders.length ? Math.round(revenue / myOrders.length) : 0}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="font-bold">Recent Orders</h2>
            <button className="text-indigo-600 text-sm font-bold">View All</button>
          </div>
          <div className="divide-y">
            {myOrders.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No orders received yet.</div>
            ) : (
              myOrders.slice(0, 5).map(order => (
                <div key={order.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
                      <ShoppingBag size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.buyerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">${order.totalAmount}</p>
                    <p className="text-[10px] font-bold uppercase text-amber-500">{order.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-6">
          <h2 className="font-bold mb-6">Store Performance</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Clock size={18} className="text-gray-400" />
                <span className="text-sm text-gray-600">Pending Approvals</span>
              </div>
              <span className="font-bold">{myProducts.filter(p => !p.isApproved).length}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle size={18} className="text-green-500" />
                <span className="text-sm text-gray-600">Active Listings</span>
              </div>
              <span className="font-bold">{myProducts.filter(p => p.isActive).length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
