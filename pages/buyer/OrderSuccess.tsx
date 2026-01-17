
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 text-green-600 rounded-full mb-8">
        <CheckCircle size={48} />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h1>
      <p className="text-lg text-gray-600 mb-10 leading-relaxed">
        Thank you for your purchase. We've received your order and notified the sellers. You'll receive an email confirmation shortly with tracking details.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
        <Link to="/orders" className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
          Track My Order
        </Link>
        <Link to="/" className="w-full sm:w-auto bg-white border-2 border-gray-100 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition flex items-center justify-center">
          Continue Shopping <ArrowRight size={18} className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
