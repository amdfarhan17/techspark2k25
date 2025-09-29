import React from 'react';
import farhanImg from '../assets/farhan.jpg';
import ameenImg from '../assets/ameen.jpg';
import guruImg from '../assets/guru.jpg';
import ragulImg from '../assets/ragul.jpg';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Coordinators = () => {
  const coordinators = [
    {
      id: 1,
      name: 'Farhan',
      role: 'Tech Head',
      specialization: 'Technical Head & Scoring Manager',
      tagline: 'Events without me? That’s like a game without players!',
      image: farhanImg,
      github: 'https://github.com/amdfarhan17',
      linkedin: 'https://www.linkedin.com/in/farhan-b1a792280',
      email: 'farhanpvt2005@gmail.com',
      phone: '+91 90427 81006'
    },
    {
      id: 2,
      name: 'Muhammed Ameen',
      role: 'Event Head',
      specialization: 'Event Manager & Operations Head',
      tagline: 'Events are my playground, and I make sure the game never stops!',
      image: ameenImg,
      github: 'https://github.com/mhdameen-7',
      linkedin: 'https://www.linkedin.com/in/mhdameen07/',
      email: 'ameenkallingal07@gmail.com',
      phone: '+91 96459 21231'
    },
    {
      id: 3,
      name: 'Gurunathan',
      role: 'Student Guide',
      specialization: 'Student Coordinator & Guide',
      tagline: 'Guiding students like Google Maps – always on the right track!',
      image: guruImg,
      github: 'https://github.com/gurunathan9080/',
      linkedin: 'https://www.linkedin.com/in/gurunathan-j-174183326',
      email: 'gurunathangs307@gmail.com',
      phone: '+91 93423 77822'
    },
    {
      id: 4,
      name: 'Ragul',
      role: 'Support Lead',
      specialization: 'Support & Logistics Manager',
      tagline: 'From chaos to control – I’m the fixer of everything!',
      image: ragulImg,
      github: 'https://github.com/ragul1104',
      linkedin: 'https://www.linkedin.com/in/ragul-608322326',
      email: 'rag7674@gmail.com',
      phone: '+91 90802 99068'
    }
  ];

  return (
    <section id="coordinators" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Meet Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Team</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate individuals working together to create an unforgettable experience
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coordinators.map((coordinator, index) => (
            <div
              key={coordinator.id}
              className="flex flex-col justify-between group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 dark:border-gray-700 p-6"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Profile Image */}
              <div className="flex justify-center mb-4">
                <img
                  src={coordinator.image}
                  alt={coordinator.name}
                  className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Profile Info */}
              <div className="text-center mb-4 flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {coordinator.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                  {coordinator.role}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {coordinator.specialization}
                </p>
                <p className="text-sm italic text-gray-500 dark:text-gray-400">
                  "{coordinator.tagline}"
                </p>
              </div>

              {/* Contact Info */}
              <div className="w-full border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{coordinator.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Phone className="h-4 w-4" />
                  <span>{coordinator.phone}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-3 mt-4">
                <a
                  href={coordinator.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={coordinator.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${coordinator.email}`}
                  className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Have questions or need assistance? Our team is here to help!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-medium"
          >
            <Mail className="h-4 w-4 mr-2" />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Coordinators;
