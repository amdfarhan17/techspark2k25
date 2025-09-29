import React, { useEffect, useRef } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

const Schedule = () => {
  const timelineRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-in-left');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (timelineRef.current) {
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      items.forEach((item) => observer.observe(item));
    }

    return () => observer.disconnect();
  }, []);

  const schedule = [
    {
      time: '09:30 AM',
      title: 'Registration & Welcome',
      location: 'Auditorium',
      description: 'Check-in, welcome kit distribution, and opening ceremony',
      type: 'general',
    },
    {
      time: '',
      title: 'Paper Presentation',
      location: 'Auditorium',
      description: 'Present innovative ideas and solutions on cutting-edge technology topics with professional presentation skills',
      type: 'competition',
    },
    {
      time: '10:30 AM',
      title: 'Mind Mashup ',
      location: 'Room No :207',
      description: 'Test your technical knowledge across various domains including programming, general knowlege, and technologies',
      type: 'competition',
    },
     {
      time: '10:30 AM',
      title: 'Sketch-To-Script',
      location: 'Room No : 211',
      description: 'Convert beautiful Figma designs into pixel-perfect, responsive web interfaces using modern frameworks ',
      type: 'competition',
    },
    {
      time: '11:00 AM',
      title: 'Error Erasers',
      location: 'Room No: 210',
      description: 'Find and fix bugs in complex code snippets across multiple programming languages and frameworks',
      type: 'competition',
    },
    {
      time: '11:30 AM',
      title: 'Free Fire',
      location: 'Room No : 211',
      description: 'Find and fix bugs in complex code across multiple languages',
      type: 'competition',
    },
    {
      time: '01:30 PM',
      title: 'Lunch Break',
      location: 'Cafeteria',
      description: 'Complimentary lunch and networking session',
      type: 'break',
    },
    {
      time: 'After Lunch',
      title: 'Price Distubation',
      location: 'Auditorium',
      description: 'All the particapent gather in Auditorium',
      type: 'result',
    },
  
  ];

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'competition':
        return 'from-blue-500 to-purple-600';
      case 'break':
        return 'from-green-500 to-teal-600';
      case 'general':
        return 'from-gray-500 to-gray-600';
      default:
        return 'from-blue-500 to-purple-600';
    }
  };

  const getEventTypeBadge = (type) => {
    switch (type) {
      case 'competition':
        return 'Competition';
      case 'break':
        return 'Break';
      case 'general':
        return 'General';
        case 'result':
          return 'Results'
      default:
        return 'Event';
    }
  };

  return (
    <section id="schedule" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Event{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Schedule
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A carefully crafted timeline of exciting events and activities
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Vertical line - desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-purple-600"></div>

          {schedule.map((event, index) => (
            <div
              key={index}
              className="timeline-item relative flex flex-col md:flex-row items-center mb-8 opacity-0"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Circle */}
              <div className="absolute md:relative left-1/2 transform -translate-x-1/2 md:translate-x-0 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 z-10 md:mr-4 md:ml-0"></div>

              {/* Event Card */}
              <div
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 md:p-6 border border-gray-100 dark:border-gray-700 w-full md:w-5/12
                  ${index % 2 === 0 ? 'md:ml-auto md:pr-8 md:text-right' : 'md:mr-auto md:pl-8 md:text-left'}
                  mt-6 md:mt-0`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold text-sm md:text-base">{event.time}</span>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${getEventTypeColor(
                      event.type
                    )}`}
                  >
                    {getEventTypeBadge(event.type)}
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {event.title}
                </h3>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{event.location}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
