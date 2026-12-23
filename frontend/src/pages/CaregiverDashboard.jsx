
import { useState } from 'react';
import { LogOut, ClipboardList, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CaregiverDashboard() {
  const { user, logout } = useAuth();

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: 'Ravi Kumar',
      service: 'Personal Care',
      date: '2026-12-24',
      time: '10:00 AM',
      address: 'Chennai',
      status: 'Pending',
    },
    {
      id: 2,
      name: 'Lakshmi Devi',
      service: 'Hospital Visit Assistance',
      date: '2026-12-25',
      time: '09:00 AM',
      address: 'Tambaram',
      status: 'Pending',
    },
    {
      id: 3,
      name: 'Murugan',
      service: 'Medicine Reminders',
      date: '2026-12-26',
      time: '05:00 PM',
      address: 'Velachery',
      status: 'Accepted',
    },
  ]);

  const updateStatus = (id, status) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  };

  const pending = requests.filter(r => r.status === 'Pending').length;
  const accepted = requests.filter(r => r.status === 'Accepted').length;
  const rejected = requests.filter(r => r.status === 'Rejected').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-800 text-white p-5 flex justify-between items-center">
        <h1 className="text-xl font-bold">Caregiver Dashboard</h1>
            <Link to="/caregiver-profile">
  My Profile
</Link>

        <button
          onClick={logout}
          className="bg-white text-blue-800 px-4 py-2 rounded-lg flex gap-2 items-center"
        >
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.fullName || 'Caregiver'}!
        </h2>

        <p className="text-gray-600 mt-2 mb-8">
          Manage elderly assistance requests assigned to you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white shadow rounded-xl p-6">
            <ClipboardList className="text-blue-700 mb-3" size={30} />
            <p className="text-gray-600">Total Requests</p>
            <h3 className="text-3xl font-bold">{requests.length}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <ClipboardList className="text-orange-500 mb-3" size={30} />
            <p className="text-gray-600">Pending Requests</p>
            <h3 className="text-3xl font-bold">{pending}</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <CheckCircle className="text-green-600 mb-3" size={30} />
            <p className="text-gray-600">Accepted Requests</p>
            <h3 className="text-3xl font-bold">{accepted}</h3>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-5">
          Service Requests
        </h2>

        <div className="space-y-5">
          {requests.map((request) => (
            <div
              key={request.id}
              className="bg-white shadow rounded-xl p-6"
            >
              <div className="flex flex-col md:flex-row justify-between gap-5">
                <div>
                  <h3 className="text-xl font-bold">
                    {request.service}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Elderly Person: {request.name}
                  </p>

                  <p className="text-gray-600">
                    Date: {request.date}
                  </p>

                  <p className="text-gray-600">
                    Time: {request.time}
                  </p>

                  <p className="text-gray-600">
                    Location: {request.address}
                  </p>

                  <p className="mt-3 font-semibold">
                    Status: <span>{request.status}</span>
                  </p>
                </div>

                {request.status === 'Pending' && (
                  <div className="flex gap-3 items-start">
                    <button
                      onClick={() => updateStatus(request.id, 'Accepted')}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg flex gap-2 items-center"
                    >
                      <CheckCircle size={17} /> Accept
                    </button>

                    <button
                      onClick={() => updateStatus(request.id, 'Rejected')}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg flex gap-2 items-center"
                    >
                      <XCircle size={17} /> Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
