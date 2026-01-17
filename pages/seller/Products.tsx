
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Plus, Edit, Trash2, Eye, EyeOff, Search } from 'lucide-react';
import { Product } from '../../types';

const SellerProducts: React.FC = () => {
  const { user } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const myProducts = products.filter(p => p.sellerId === user?.id);
  const filteredProducts = myProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const toggleStatus = (product: Product) => {
    updateProduct({ ...product, isActive: !product.isActive });
  };

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: 'p' + Math.random().toString(36).substr(2, 9),
      sellerId: user?.id!,
      sellerName: user?.name!,
      name: 'New Product',
      description: 'Describe your product...',
      category: 'Electronics',
      basePrice: 100,
      images: ['https://picsum.photos/seed/product/600/600'],
      variants: [{ id: 'v' + Date.now(), name: 'Default', price: 100, stock: 10, attributes: {} }],
      isApproved: true,
      isActive: true,
      createdAt: new Date().toISOString()
    };
    addProduct(newProduct);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Products</h1>
          <p className="text-gray-500">Manage your inventory and product listings.</p>
        </div>
        <button 
          onClick={handleAddProduct}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-indigo-700 transition"
        >
          <Plus size={20} className="mr-2" /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b">
          <div className="relative max-w-md">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-xs font-bold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Approval</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={product.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-bold text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium">{product.variants.reduce((acc, v) => acc + v.stock, 0)}</span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">${product.basePrice}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toggleStatus(product)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${product.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
                    >
                      {product.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${product.isApproved ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                      {product.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition"><Edit size={16} /></button>
                      <button onClick={() => deleteProduct(product.id)} className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerProducts;
