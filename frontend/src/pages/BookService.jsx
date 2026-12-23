
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock, MapPin } from 'lucide-react';

export default function BookService() {
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    service: location.state?.service || '',
    date: '',
    time: '',
    address: '',
    notes: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Your booking request has been submitted successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate('/services')}
          className="flex items-center gap-2 text-blue-700 mb-6"
        >
          <ArrowLeft size={20} /> Back to Services
        </button>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Book a Service
          </h1>
          <p className="text-gray-600 mb-6">
            Fill in your details to request assistance.
          </p>

          {message && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-5">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-medium mb-2">Full Name</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">Select Service</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              >
                <option value="">Choose a service</option>
                <option>Personal Care</option>
                <option>Companionship</option>
                <option>Medicine Reminders</option>
                <option>Mobility Assistance</option>
                <option>Hospital Visit Assistance</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                <CalendarDays className="inline mr-2" size={18} />
                Preferred Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                <Clock className="inline mr-2" size={18} />
                Preferred Time
              </label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                <MapPin className="inline mr-2" size={18} />
                Address
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows="3"
                className="w-full border rounded-lg p-3"
                placeholder="Enter your complete address"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                className="w-full border rounded-lg p-3"
                placeholder="Any special requirements?"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg"
            >
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
