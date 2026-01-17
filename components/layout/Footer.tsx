
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-12 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold text-indigo-600 mb-4">OmniVendor</h3>
          <p className="text-sm text-gray-600">The ultimate multi-vendor marketplace solution for businesses of all sizes.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Shop</h4>
          <ul className="text-sm text-gray-600 space-y-2">
            <li><a href="#" className="hover:text-indigo-600">Electronics</a></li>
            <li><a href="#" className="hover:text-indigo-600">Fashion</a></li>
            <li><a href="#" className="hover:text-indigo-600">Home & Living</a></li>
            <li><a href="#" className="hover:text-indigo-600">Sportswear</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="text-sm text-gray-600 space-y-2">
            <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-600">Become a Seller</a></li>
            <li><a href="#" className="hover:text-indigo-600">Contact Support</a></li>
            <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <p className="text-sm text-gray-600 mb-4">Subscribe to get special offers and updates.</p>
          <div className="flex">
            <input type="email" placeholder="Email address" className="bg-gray-100 border-none rounded-l-lg py-2 px-4 w-full text-sm" />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-indigo-700">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-gray-500">
        © {new Date().getFullYear()} OmniVendor Marketplace. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
