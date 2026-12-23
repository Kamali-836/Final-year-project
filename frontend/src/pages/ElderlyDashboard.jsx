
import { Link } from 'react-router-dom';
import {
  Heart,
  Pill,
  Users,
  Activity,
  CalendarCheck,
  ClipboardList,
  LogOut,
  UserRound,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function ElderlyDashboard() {
  const { user, logout } = useAuth();

  const services = [
    {
      title: 'Personal Care',
      description: 'Get assistance with daily activities.',
      icon: Heart,
      path: '/services',
    },
    {
      title: 'Medicine Reminders',
      description: 'Manage your daily medicine schedule.',
      icon: Pill,
      path: '/medicine-reminders',
    },
    {
      title: 'Companionship',
      description: 'Connect with caring companions.',
      icon: Users,
      path: '/services',
    },
    {
      title: 'Health Support',
      description: 'Get help with your health needs.',
      icon: Activity,
      path: '/services',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navigation Bar */}
      <nav className="bg-blue-800 text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4">

        <h1 className="text-xl font-bold">
          Elderly Assistance Platform
        </h1>

        <div className="flex flex-wrap items-center gap-4">

          <Link to="/elderly-dashboard">
            Dashboard
          </Link>

          <Link to="/services">
            Services
          </Link>

          <Link to="/my-bookings">
            My Bookings
          </Link>

          <Link
            to="/elderly-profile"
            className="flex items-center gap-1"
          >
            <UserRound size={17} />
            My Profile
          </Link>

          <button
            onClick={logout}
            className="bg-white text-blue-800 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </nav>

      {/* Main Dashboard */}
      <main className="max-w-6xl mx-auto p-6">

        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.fullName || 'User'}!
        </h2>

        <p className="text-gray-600 mt-2 mb-8">
          We're here to make your daily life easier and safer.
        </p>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
              >

                <Icon
                  size={35}
                  className="text-blue-700 mb-4"
                />

                <h3 className="text-lg font-bold text-gray-800">
                  {service.title}
                </h3>

                <p className="text-gray-600 mt-2 mb-5">
                  {service.description}
                </p>

                <Link
                  to={service.path}
                  className="text-blue-700 font-semibold hover:underline"
                >
                  Explore Service →
                </Link>

              </div>
            );
          })}

        </div>

        {/* Quick Access Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Link
            to="/services"
            className="bg-blue-700 text-white rounded-xl p-6 hover:bg-blue-800 transition"
          >
            <CalendarCheck size={30} className="mb-3" />

            <h3 className="text-xl font-bold">
              Book a Service
            </h3>

            <p className="mt-2">
              Request assistance whenever you need it.
            </p>
          </Link>

          <Link
            to="/my-bookings"
            className="bg-white shadow rounded-xl p-6 hover:bg-gray-100 transition"
          >
            <ClipboardList
              size={30}
              className="text-blue-700 mb-3"
            />

            <h3 className="text-xl font-bold">
              My Bookings
            </h3>

            <p className="text-gray-600 mt-2">
              View your service requests and their status.
            </p>
          </Link>

        </div>

        {/* Medicine Reminder Quick Access */}
        <Link
          to="/medicine-reminders"
          className="block mt-5 bg-white shadow rounded-xl p-6 hover:bg-gray-100 transition"
        >
          <div className="flex items-center gap-3">
            <Pill size={30} className="text-blue-700" />

            <div>
              <h3 className="text-xl font-bold">
                Medicine Reminders
              </h3>

              <p className="text-gray-600 mt-1">
                View and manage your medicine schedule.
              </p>
            </div>
          </div>
        </Link>

      </main>
    </div>
  );
}
