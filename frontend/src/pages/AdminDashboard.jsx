
import { useState } from 'react';
import {
  Users,
  UserRound,
  Heart,
  Search,
  Trash2,
  LogOut,
  ClipboardList,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const [users, setUsers] = useState([
    { id: 1, name: 'Ravi Kumar', email: 'ravi@gmail.com', role: 'ELDERLY' },
    { id: 2, name: 'Lakshmi Devi', email: 'lakshmi@gmail.com', role: 'ELDERLY' },
    { id: 3, name: 'Arun Kumar', email: 'arun@gmail.com', role: 'CAREGIVER' },
    { id: 4, name: 'Priya Sharma', email: 'priya@gmail.com', role: 'CAREGIVER' },
  ]);

  const [search, setSearch] = useState('');

  const deleteUser = (id) => {
    if (window.confirm('Are you sure you want to remove this user?')) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const elderlyCount = users.filter(u => u.role === 'ELDERLY').length;
  const caregiverCount = users.filter(u => u.role === 'CAREGIVER').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 text-white p-5 flex justify-between items-center">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logout}
          className="bg-white text-gray-900 px-4 py-2 rounded-lg flex gap-2 items-center"
        >
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.fullName || 'Admin'}!
        </h2>

        <p className="text-gray-600 mt-2 mb-8">
          Monitor and manage the Elderly Assistance Platform.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white shadow rounded-xl p-6">
            <Users size={32} className="text-blue-700 mb-3" />
            <p className="text-gray-600">Total Users</p>
            <h3 className="text-3xl font-bold">{users.length}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <Heart size={32} className="text-pink-600 mb-3" />
            <p className="text-gray-600">Elderly Users</p>
            <h3 className="text-3xl font-bold">{elderlyCount}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <UserRound size={32} className="text-green-600 mb-3" />
            <p className="text-gray-600">Caregivers</p>
            <h3 className="text-3xl font-bold">{caregiverCount}</h3>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold">User Management</h2>

            <div className="flex items-center border rounded-lg px-3">
              <Search size={18} className="text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="p-2 outline-none"
              />
            </div>
          </div>

          {filteredUsers.length === 0 ? (
            <p className="text-gray-500 py-5">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-gray-600">
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b">
                      <td className="p-3">{u.name}</td>
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">{u.role}</td>
                      <td className="p-3">
                        <button
                          onClick={() => deleteUser(u.id)}
                          className="text-red-600 flex gap-1 items-center"
                        >
                          <Trash2 size={17} /> Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-xl p-6 mt-6">
          <ClipboardList className="text-blue-700 mb-3" size={30} />
          <h2 className="text-xl font-bold">Booking Management</h2>
          <p className="text-gray-600 mt-2">
            Booking management will be connected to the backend database
            in the integration stage.
          </p>
        </div>
      </main>
    </div>
  );
}
