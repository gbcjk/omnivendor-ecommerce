
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, LogOut, LayoutDashboard, Search, Menu, X, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useData } from '../../context/DataContext';
import { Role } from '../../types';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { settings } = useData();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-indigo-600 tracking-tight">{settings.siteName}</span>
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-lg py-2 pl-10 pr-4 text-sm transition-all"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {!user || user.role === Role.BUYER ? (
              <>
                <Link to="/cart" className="relative group">
                  <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-indigo-600" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                      {totalItems}
                    </span>
                  )}
                </Link>
                {user && (
                  <Link to="/orders" className="text-sm font-medium text-gray-600 hover:text-indigo-600">My Orders</Link>
                )}
              </>
            ) : null}

            {user ? (
              <div className="flex items-center space-x-4 border-l pl-4">
                {user.role === Role.SELLER && (
                  <Link to="/seller/dashboard" className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-indigo-600">
                    <LayoutDashboard size={18} />
                    <span>Seller Center</span>
                  </Link>
                )}
                {user.role === Role.ADMIN && (
                  <Link to="/admin/dashboard" className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-indigo-600">
                    <LayoutDashboard size={18} />
                    <span>Admin Panel</span>
                  </Link>
                )}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                      {user.name[0]}
                    </div>
                    <span>{user.name.split(' ')[0]}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="py-2">
                      <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</Link>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2">
                        <LogOut size={14} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Log in</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <ShoppingCart size={24} className="text-gray-600" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">{totalItems}</span>
              )}
            </Link>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 text-sm"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          </div>
          {user ? (
            <>
              <div className="flex items-center space-x-3 pb-4 border-b">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                  {user.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{user.role}</p>
                </div>
              </div>
              {user.role === Role.SELLER && <Link to="/seller/dashboard" className="block py-2 text-gray-700">Seller Dashboard</Link>}
              {user.role === Role.ADMIN && <Link to="/admin/dashboard" className="block py-2 text-gray-700">Admin Dashboard</Link>}
              <Link to="/profile" className="block py-2 text-gray-700">Profile</Link>
              <Link to="/orders" className="block py-2 text-gray-700">My Orders</Link>
              <button onClick={handleLogout} className="block w-full text-left py-2 text-red-600">Logout</button>
            </>
          ) : (
            <div className="space-y-2">
              <Link to="/login" className="block w-full text-center py-2 border rounded-lg">Log in</Link>
              <Link to="/register" className="block w-full text-center py-2 bg-indigo-600 text-white rounded-lg">Sign up</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
