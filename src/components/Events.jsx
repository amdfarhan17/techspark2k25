import React, { useState } from 'react';
import { Code, Presentation, Gamepad2, Palette, Bug ,Brain} from 'lucide-react';

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const events = [
    {
      id: 1,
      title: 'Mind Mashup',
      description: 'Test your technical knowledge across various domains including programming, general knowlege, and technologies with fun 😂.',
      icon: Brain,
      category: 'Fun',
      rounds: '3 Rounds',
      teamSize: '2 members',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 2,
      title: 'Paper Presentation',
      description: 'Present innovative ideas and solutions on cutting-edge technology topics with professional presentation skills 🧑‍🏫.',
      icon: Presentation,
      category: 'Presentation',
      rounds: '1 Rounds',
      teamSize: '2-4 members',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 3,
      title: 'Error Erasers',
      description: 'Find and fix bugs in complex code snippets across multiple programming languages and frameworks 👾.',
      icon: Bug,
      category: 'Coding',
      rounds: '2 Rounds',
      teamSize: '2 members',
      color: 'from-red-500 to-pink-600'
    },
    {
      id: 4,
      title: 'Sketch-To-Script',
      description: 'Convert beautiful Figma designs into pixel-perfect, responsive web interfaces using modern frameworks 💻.',
      icon: Palette,
      category: 'Coding',
      rounds: '2 Rounds',
      teamSize: '2 members',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 5,
      title: 'Free Fire ',
      description: 'Showcase your gaming skills, team spirit, and survival tactics in the ultimate Free Fire battle royale 🎮 !',
      icon: Gamepad2,
      category: 'Fun',
      rounds: '2 Rounds',
      teamSize: '4 members',
      color: 'from-orange-500 to-yellow-600'
    }
  ];

  const categories = ['All', 'Coding', 'Presentation', 'Fun'];

  const filteredEvents = activeFilter === 'All' 
    ? events 
    : events.filter(event => event.category === activeFilter);

  const handleRegisterClick = () => {
    window.open('https://forms.google.com/example', '_blank');
  };

  return (
    <section id="events" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Exciting <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Events</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Compete in diverse challenges designed to test your skills and creativity
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredEvents.map((event, index) => (
            <div
              key={event.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Event Header */}
              <div className={`h-32 bg-gradient-to-br ${event.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 right-4">
                  <event.icon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                    {event.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {event.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Rounds:</span>
                    <span className="text-gray-900 dark:text-white font-medium">{event.rounds}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Team Size:</span>
                    <span className="text-gray-900 dark:text-white font-medium">{event.teamSize}</span>
                  </div>
                </div>

                {/* Registration Fee & Button */}
                <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      Registration: ₹200
                    </span>
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                      Per Person
                    </span>
                  </div>
                  <button
                    onClick={handleRegisterClick}
                    className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${event.color} hover:shadow-lg transform hover:scale-105 transition-all`}
                  >
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Registration Note */}
        <div className="text-center mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-blue-800 dark:text-blue-200">
            <strong>Note:</strong> Registration fee covers events, certificates, and refreshments. 
            Early registration gets you exclusive TechSpark merchandise!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Events;
