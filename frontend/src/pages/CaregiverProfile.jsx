
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRound, Phone, MapPin, Clock } from 'lucide-react';

export default function CaregiverProfile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    phone: '',
    location: '',
    experience: '',
    availability: 'Available',
    skills: 'Personal Care, Companionship',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <UserRound size={35} className="text-blue-700" />
          <div>
            <h1 className="text-3xl font-bold">Caregiver Profile</h1>
            <p className="text-gray-600">Manage your personal details</p>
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
              Location
            </label>
            <input
              name="location"
              value={profile.location}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Enter your location"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Experience
            </label>
            <input
              name="experience"
              value={profile.experience}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Example: 3 years"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Skills
            </label>
            <textarea
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              <Clock size={17} className="inline mr-2" />
              Availability
            </label>
            <select
              name="availability"
              value={profile.availability}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option>Available</option>
              <option>Busy</option>
              <option>Unavailable</option>
            </select>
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
