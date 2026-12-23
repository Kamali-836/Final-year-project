
import { useState } from 'react';
import { CalendarDays, Clock, ClipboardList } from 'lucide-react';

export default function MyBookings() {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      service: 'Personal Care',
      date: '2026-12-25',
      time: '10:00',
      status: 'Pending',
    },
    {
      id: 2,
      service: 'Hospital Visit Assistance',
      date: '2026-12-27',
      time: '09:30',
      status: 'Accepted',
    },
  ]);

  const cancelBooking = (id) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: 'Cancelled' }
          : booking
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          My Bookings
        </h1>

        <p className="text-gray-600 mb-8">
          View and manage your assistance requests.
        </p>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <ClipboardList size={40} className="mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600">You have no bookings yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl shadow p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {booking.service}
                    </h2>

                    <p className="text-gray-600 mt-3">
                      <CalendarDays size={17} className="inline mr-2" />
                      {booking.date}
                    </p>

                    <p className="text-gray-600 mt-2">
                      <Clock size={17} className="inline mr-2" />
                      {booking.time}
                    </p>

                    <p className="mt-3 font-medium">
                      Status: {' '}
                      <span className={
                        booking.status === 'Accepted'
                          ? 'text-green-600'
                          : booking.status === 'Cancelled'
                          ? 'text-red-600'
                          : 'text-orange-600'
                      }>
                        {booking.status}
                      </span>
                    </p>
                  </div>

                  {booking.status === 'Pending' && (
                    <button
                      onClick={() => cancelBooking(booking.id)}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg h-fit"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
