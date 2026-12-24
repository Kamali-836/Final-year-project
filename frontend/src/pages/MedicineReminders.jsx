
import { useState } from 'react';
import { Pill, Plus, Trash2, Clock } from 'lucide-react';

export default function MedicineReminders() {
  const [medicines, setMedicines] = useState([
    {
      id: 1,
      name: 'Vitamin D',
      dosage: '1 tablet',
      time: '08:00',
      frequency: 'Daily',
    },
    {
      id: 2,
      name: 'Blood Pressure Tablet',
      dosage: '1 tablet',
      time: '20:00',
      frequency: 'Daily',
    },
  ]);

  const [form, setForm] = useState({
    name: '',
    dosage: '',
    time: '',
    frequency: 'Daily',
  });

  const addMedicine = (e) => {
    e.preventDefault();

    setMedicines([
      ...medicines,
      { ...form, id: Date.now() },
    ]);

    setForm({
      name: '',
      dosage: '',
      time: '',
      frequency: 'Daily',
    });
  };

  const deleteMedicine = (id) => {
    setMedicines(medicines.filter((medicine) => medicine.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Medicine Reminders
        </h1>

        <p className="text-gray-600 mb-8">
          Manage your daily medicine schedule.
        </p>

        <div className="bg-white shadow rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Plus className="text-blue-700" />
            Add New Medicine
          </h2>

          <form onSubmit={addMedicine} className="space-y-4">
            <input
              type="text"
              placeholder="Medicine Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg p-3"
            />

            <input
              type="text"
              placeholder="Dosage (Example: 1 tablet)"
              required
              value={form.dosage}
              onChange={(e) => setForm({ ...form, dosage: e.target.value })}
              className="w-full border rounded-lg p-3"
            />

            <div>
              <label className="block font-medium mb-2">Reminder Time</label>
              <input
                type="time"
                required
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full border rounded-lg p-3"
              />
            </div>

            <select
              value={form.frequency}
              onChange={(e) => setForm({ ...form, frequency: e.target.value })}
              className="w-full border rounded-lg p-3"
            >
              <option>Daily</option>
              <option>Twice Daily</option>
              <option>Weekly</option>
            </select>

            <button
              type="submit"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
            >
              Add Medicine
            </button>
          </form>
        </div>

        <h2 className="text-2xl font-bold mb-5">My Medicine Schedule</h2>

        <div className="space-y-4">
          {medicines.map((medicine) => (
            <div
              key={medicine.id}
              className="bg-white shadow rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4"
            >
              <div className="flex gap-4 items-center">
                <Pill size={35} className="text-blue-700" />

                <div>
                  <h3 className="text-lg font-bold">{medicine.name}</h3>
                  <p className="text-gray-600">{medicine.dosage}</p>
                  <p className="text-gray-600">{medicine.frequency}</p>
                  <p className="text-blue-700 mt-1">
                    <Clock size={16} className="inline mr-2" />
                    {medicine.time}
                  </p>
                </div>
              </div>

              <button
                onClick={() => deleteMedicine(medicine.id)}
                className="text-red-600 flex items-center gap-2"
              >
                <Trash2 size={18} /> Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
