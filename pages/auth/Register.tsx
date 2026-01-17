
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import { User, Store, ShieldCheck, Mail, Lock, UserCheck, ArrowRight } from 'lucide-react';

const Register: React.FC = () => {
  const [role, setRole] = useState<Role>(Role.BUYER);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await register({ name, email, role });
      navigate(role === Role.SELLER ? '/seller/dashboard' : '/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border">
        {/* Left Side: Info */}
        <div className="bg-indigo-600 p-12 text-white flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold mb-6 text-white">Join OmniVendor</h1>
          <p className="text-indigo-100 mb-10">Start your journey today with the world's most trusted multi-vendor marketplace.</p>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-2 rounded-lg"><UserCheck size={20} className="text-white" /></div>
              <div>
                <h4 className="font-bold text-white">Seamless Experience</h4>
                <p className="text-sm text-indigo-100">One account for all your shopping needs.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-2 rounded-lg"><Store size={20} className="text-white" /></div>
              <div>
                <h4 className="font-bold text-white">Seller Support</h4>
                <p className="text-sm text-indigo-100">Powerful tools to help you grow your business.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-2 rounded-lg"><ShieldCheck size={20} className="text-white" /></div>
              <div>
                <h4 className="font-bold text-white">Full Protection</h4>
                <p className="text-sm text-indigo-100">Escrow and dispute resolution built-in.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-10 md:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Create Account</h2>
          
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setRole(Role.BUYER)}
                className={`p-4 rounded-xl border-2 transition text-center flex flex-col items-center justify-center ${role === Role.BUYER ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-gray-200'}`}>
                <User className="mb-2" size={20} />
                <span className="text-sm font-bold">Buyer</span>
              </button>
              <button 
                type="button"
                onClick={() => setRole(Role.SELLER)}
                className={`p-4 rounded-xl border-2 transition text-center flex flex-col items-center justify-center ${role === Role.SELLER ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-gray-200'}`}>
                <Store className="mb-2" size={20} />
                <span className="text-sm font-bold">Seller</span>
              </button>
               <button 
                type="button"
                onClick={() => setRole(Role.ADMIN)}
                className={`p-4 rounded-xl border-2 transition text-center flex flex-col items-center justify-center ${role === Role.ADMIN ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-gray-200'}`}>
                <Store className="mb-2" size={20} />
                <span className="text-sm font-bold">Admin</span>
              </button>
            </div>

            {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium">{error}</div>}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input type="text"value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none"
                placeholder="John Doe" required/>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center disabled:bg-indigo-400"
            >
              {isLoading ? 'Creating Account...' : 'Get Started'}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
