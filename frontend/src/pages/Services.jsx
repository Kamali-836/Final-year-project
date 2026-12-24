
import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  Pill,
  Accessibility,
  Hospital,
  ArrowRight,
  Home,
} from 'lucide-react';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Personal Care',
      description: 'Get assistance with bathing, grooming, dressing and everyday personal activities.',
      icon: Heart,
      color: 'bg-pink-100 text-pink-600',
    },
    {
      id: 2,
      title: 'Companionship',
      description: 'Enjoy friendly conversations, social interaction and emotional support.',
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      id: 3,
      title: 'Medicine Reminders',
      description: 'Receive help remembering your prescribed medication schedules.',
      icon: Pill,
      color: 'bg-green-100 text-green-600',
    },
    {
      id: 4,
      title: 'Mobility Assistance',
      description: 'Get support with walking, movement and everyday mobility activities.',
      icon: Accessibility,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      id: 5,
      title: 'Hospital Visit Assistance',
      description: 'Get assistance travelling to hospitals and attending medical appointments.',
      icon: Hospital,
      color: 'bg-blue-100 text-blue-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-800">
          Elderly Assistance
        </h1>

        <Link
          to="/elderly-dashboard"
          className="flex items-center gap-2 text-blue-700 font-semibold"
        >
          <Home size={18}/>
          Dashboard
        </Link>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Heading */}
        <section className="text-center mb-12">
          <p className="text-blue-700 font-semibold mb-2">
            OUR SERVICES
          </p>

          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Assistance Made Easier
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore our support services designed to make everyday life
            safer, easier and more comfortable for elderly individuals.
          </p>
        </section>

        {/* Service Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition"
              >

                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${service.color}`}>
                  <Icon size={29}/>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-500 leading-relaxed mb-6">
                  {service.description}
                </p>

                <Link
                  to="/book-service"
                  state={{ service: service.title }}
                  className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900"
                >
                  Book This Service
                  <ArrowRight size={18}/>
                </Link>

              </div>
            );
          })}

        </section>

        {/* Support */}
        <section className="mt-12 bg-blue-700 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">
            Need Assistance?
          </h2>

          <p className="text-blue-100">
            Choose a service that suits your needs and submit a booking request.
          </p>
        </section>

      </main>
    </div>
  );
}

export default Services;
