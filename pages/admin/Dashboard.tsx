
import React from 'react';
import { useData } from '../../context/DataContext';
import { Users, Store, Package, ShoppingBag, ShieldAlert, BarChart3 } from 'lucide-react';
import { url } from 'inspector';

const AdminDashboard: React.FC = () => {
  const { users, products, orders } = useData();

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalSellers = users.filter(u => u.role === 'SELLER').length;
  const totalBuyers = users.filter(u => u.role === 'BUYER').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Command Center</h1>
        <p className="text-gray-500">System-wide overview and analytics.</p>
      </div>
      <div className="mb-8 bg-indigo-50 p-4 rounded-lg">
        <button className="bg-indigo-200 text-white px-4 py-2 rounded-lg mr-2">User Identify</button>
        <button className="bg-indigo-200 text-white px-4 py-2 rounded-lg" onClick={() => {window.location.href = '/admin/products'}}>Product Approve</button>
        <button className="bg-indigo-200 text-white px-4 py-2 rounded-lg">Order Management</button>
        <button>
          <a href="https://omnivendor-docs.example.com/admin-guide" target="_blank" rel="noopener noreferrer" className="bg-indigo-200 text-white px-4 py-2 rounded-lg">
            Admin Docs
          </a>
        </button>
        <button className="bg-indigo-200 text-white px-4 py-2 rounded-lg">site connfig</button>
      </div>
      <div className="mb-8 bg-indigo-50 p-4 rounded-lg">
        <div className="flex items-center space-x-3">
          <ShieldAlert size={24} className="text-indigo-600" />
          <div>
            <h2 className="font-bold text-indigo-700">Important Notice</h2>
            <p className="text-indigo-700 text-sm">Ensure all vendor products are approved to maintain platform quality.</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl border shadow-sm border-l-4 border-l-indigo-600">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <Users size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold">+12%</span>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Users</p>
          <h3 className="text-2xl font-black">{users.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm border-l-4 border-l-green-600">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <Store size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold">+5%</span>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Sellers</p>
          <h3 className="text-2xl font-black">{totalSellers}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm border-l-4 border-l-green-600">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <Store size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold">+5%</span>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Buyers</p>
          <h3 className="text-2xl font-black">{totalBuyers}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm border-l-4 border-l-amber-600">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <Package size={20} />
            </div>
            <span className="text-red-600 text-xs font-bold">-2%</span>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Products</p>
          <h3 className="text-2xl font-black">{products.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border shadow-sm border-l-4 border-l-blue-600">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <BarChart3 size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold">+24%</span>
          </div>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Platform GMV</p>
          <h3 className="text-2xl font-black">${totalRevenue.toLocaleString()}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold">System Health</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Server Status</span>
              <span className="flex items-center text-green-600 text-xs font-bold uppercase">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pending Approvals</span>
              <span className="text-xs font-bold text-amber-600">{products.filter(p => !p.isApproved).length} Products</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Active Disputes</span>
              <span className="text-xs font-bold text-red-600">0 Reported</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-bold">Recent Activity</h2>
          </div>
          <div className="p-4 space-y-4">
            {orders.slice(0, 4).map(o => (
              <div key={o.id} className="flex items-center space-x-3 text-sm p-2 hover:bg-gray-50 rounded-xl transition">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  <ShoppingBag size={14} />
                </div>
                <p className="flex-grow">
                  <span className="font-bold text-gray-900">{o.buyerName}</span> placed order <span className="font-mono">{o.id}</span>
                </p>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">2m ago</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
