
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { User as UserIcon, Settings, Shield, Package, Store, LogOut, ChevronRight } from 'lucide-react';
import { Role } from '../../types';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { orders, products } = useData();

  if (!user) return null;

  const userOrders = orders.filter(o => o.buyerId === user.id);
  const sellerProducts = products.filter(p => p.sellerId === user.id);
  const sellerOrders = orders.filter(o => o.sellerId === user.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden mb-8">
        <div className="bg-indigo-600 h-32"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6">
            <div className="w-32 h-32 rounded-3xl bg-white p-2 border shadow-lg">
              <div className="w-full h-full rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <UserIcon size={48} />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">{user.name}</h1>
              <p className="text-gray-500">{user.email}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
                  {user.role}
                </span>
                {user.isVerified && (
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider flex items-center">
                    <Shield size={10} className="mr-1" /> Verified
                  </span>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 md:flex-none px-6 py-2 border-2 border-gray-100 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition">
                Edit Profile
              </button>
              <button onClick={logout} className="p-2 border-2 border-red-50 text-red-100 rounded-xl hover:bg-red-50 text-red-600 transition">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Account Details */}
        <div className="bg-white p-8 rounded-3xl border shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <Settings size={20} className="mr-2 text-indigo-600" /> Account Settings
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Login Email</p>
                <p className="font-medium text-gray-900">{user.email}</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </div>
            <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Security</p>
                <p className="font-medium text-gray-900">Password & 2FA</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </div>
          </div>
        </div>

        {/* Stats based on Role */}
        <div className="bg-white p-8 rounded-3xl border shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <Package size={20} className="mr-2 text-indigo-600" /> Quick Stats
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-indigo-50">
              <p className="text-2xl font-black text-indigo-600">{userOrders.length}</p>
              <p className="text-xs font-bold text-indigo-700 uppercase">Orders Placed</p>
            </div>
            {user.role === Role.SELLER && (
              <>
                <div className="p-4 rounded-2xl bg-green-50">
                  <p className="text-2xl font-black text-green-600">{sellerProducts.length}</p>
                  <p className="text-xs font-bold text-green-700 uppercase">Live Products</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50">
                  <p className="text-2xl font-black text-amber-600">{sellerOrders.length}</p>
                  <p className="text-xs font-bold text-amber-700 uppercase">Sales Count</p>
                </div>
              </>
            )}
            {user.role === Role.ADMIN && (
              <div className="p-4 rounded-2xl bg-red-50">
                <p className="text-2xl font-black text-red-600">Admin</p>
                <p className="text-xs font-bold text-red-700 uppercase">Full Access</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
