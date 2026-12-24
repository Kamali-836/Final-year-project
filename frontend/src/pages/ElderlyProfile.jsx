
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRound, Phone, MapPin, Heart, Users } from 'lucide-react';

export default function ElderlyProfile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    phone: '',
    address: '',
    emergencyName: '',
    emergencyPhone: '',
    medicalNotes: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Your profile has been updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <UserRound size={35} className="text-blue-700" />
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-gray-600">Manage your personal information</p>
          </div>
        </div>

        {message && (
          <p className="bg-green-100 text-green-800 p-3 rounded-lg mb-5">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">Full Name</label>
            <input
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              <Phone size={17} className="inline mr-2" />
              Phone Number
            </label>
            <input
              name="phone"
              type="tel"
              value={profile.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Enter phone number"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              <MapPin size={17} className="inline mr-2" />
              Home Address
            </label>
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg p-3"
              placeholder="Enter your address"
            />
          </div>

          <hr />

          <h2 className="text-xl font-bold flex items-center gap-2">
            <Users size={22} className="text-blue-700" />
            Emergency Contact
          </h2>

          <div>
            <label className="block font-medium mb-2">
              Emergency Contact Name
            </label>
            <input
              name="emergencyName"
              value={profile.emergencyName}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Enter contact person's name"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Emergency Contact Number
            </label>
            <input
              name="emergencyPhone"
              type="tel"
              value={profile.emergencyPhone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Enter emergency number"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              <Heart size={17} className="inline mr-2" />
              Medical Notes (Optional)
            </label>
            <textarea
              name="medicalNotes"
              value={profile.medicalNotes}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg p-3"
              placeholder="Enter important medical information"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
