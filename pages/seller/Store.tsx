
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Store as StoreIcon, Save, Globe, Phone, MapPin } from 'lucide-react';

const SellerStore: React.FC = () => {
  const { user } = useAuth();
  const [storeName, setStoreName] = useState(user?.storeName || '');
  const [desc, setDesc] = useState(user?.storeDescription || '');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Store Settings</h1>
        <p className="text-gray-500">Configure how your brand appears to customers.</p>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="p-8">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-24 h-24 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <StoreIcon size={40} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Store Identity</h2>
              <p className="text-sm text-gray-500">Update your store logo and basic information.</p>
            </div>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Store Name</label>
                <input 
                  type="text" 
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none transition"
                  placeholder="Brand Name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Support Email</label>
                <input 
                  type="email" 
                  defaultValue={user?.email}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none transition bg-gray-50 cursor-not-allowed"
                  disabled
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Store Description</label>
              <textarea 
                rows={4}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none transition"
                placeholder="Tell customers about your store..."
              ></textarea>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-xl font-bold mb-6">Payout Information</h2>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Bank Account Details</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none transition"
                  placeholder="IBAN / Account Number"
                />
                <p className="text-xs text-gray-400 mt-2 italic">Earnings are released 7 days after delivery confirmation.</p>
              </div>
            </div>

            <div className="pt-6">
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center">
                <Save size={20} className="mr-2" /> Save Store Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SellerStore;
