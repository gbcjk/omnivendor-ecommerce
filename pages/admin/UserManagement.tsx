
import React from 'react';
import { useData } from '../../context/DataContext';
import { ShieldCheck, UserX, UserCheck } from 'lucide-react';
import { Role } from '../../types';

const AdminUserManagement: React.FC = () => {
  const { users, updateUserStatus, verifySeller } = useData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-gray-500">Monitor and manage all platform participants.</p>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-xs font-bold text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {users.map((user: { id: string; name: string; email: string; role: Role; isSuspended: boolean; isVerified?: boolean }) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      user.role === Role.ADMIN ? 'bg-red-100 text-red-700' : 
                      user.role === Role.SELLER ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${user.isSuspended ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'}`}>
                      {user.isSuspended ? 'Suspended' : 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {user.role === Role.SELLER && (
                      <div className="flex items-center">
                        {user.isVerified ? (
                          <span className="text-green-600 flex items-center text-xs font-bold">
                            <ShieldCheck size={14} className="mr-1" /> Verified
                          </span>
                        ) : (
                          <button 
                            onClick={() => verifySeller(user.id)}
                            className="text-indigo-600 text-xs font-bold hover:underline"
                          >
                            Verify Seller
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      {user.isSuspended ? (
                        <button onClick={() => updateUserStatus(user.id, false)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg"><UserCheck size={18} /></button>
                      ) : (
                        <button onClick={() => updateUserStatus(user.id, true)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><UserX size={18} /></button>
                      )}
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

export default AdminUserManagement;
