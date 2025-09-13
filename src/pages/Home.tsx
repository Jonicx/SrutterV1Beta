import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import EventCard from '../components/EventCard';
import eventsData from '../data/events.json';

const Home: React.FC = () => {
  const featuredEvents = eventsData.filter(event => event.featured);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Events in Tanzania 
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover concerts, festivals, sports events and more across Tanzania and East Africa
          </p>
          <Link
            to="/events"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors inline-flex items-center"
          >
            Browse Events
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Simple Stats */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-white mb-2">500+</div>
                <div className="text-gray-300">Events</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">50K+</div>
                <div className="text-gray-300">Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">25+</div>
                <div className="text-gray-300">Cities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Featured Events
            </h2>
            <p className="text-gray-300">
              Popular events happening soon
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} className='shadow-lg bg-gray-900'/>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link
              to="/events"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;