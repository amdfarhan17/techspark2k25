// import React, { useState, useEffect } from 'react';
// import { Calendar, MapPin, Users, Trophy } from 'lucide-react';
// import ParticleBackground from './ParticleBackground';

// const Hero = () => {
//   const [timeLeft, setTimeLeft] = useState(null);

//   useEffect(() => {
//     // ✅ Target Event Date → 26th September 2025 at 09:30 AM
//     const eventDate = new Date('2025-09-26T09:30:00').getTime();

//     const updateCountdown = () => {
//       const now = new Date().getTime();
//       const difference = eventDate - now;

//       if (difference > 0) {
//         const days = Math.floor(difference / (1000 * 60 * 60 * 24));
//         const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((difference % (1000 * 60)) / 1000);

//         setTimeLeft({ days, hours, minutes, seconds });
//       } else {
//         setTimeLeft(null); // event started
//       }
//     };

//     updateCountdown(); // Run immediately on mount
//     const timer = setInterval(updateCountdown, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const handleRegisterClick = () => {
//     window.open(
//       'https://docs.google.com/forms/d/e/1FAIpQLSck20s-8odXSoPJaooG94784sKqnCsNqi2MtXSLdyofETwxMQ/viewform?usp=preview',
//       '_blank'
//     );
//   };

//   const stats = [
//     { icon: Users, value: '1200+', label: 'Participants' },
//     { icon: Trophy, value: 'Trophy', label: 'For Winners' },
//     { icon: Calendar, value: '1', label: 'Day' },
//     { icon: MapPin, value: '5', label: 'Events' }
//   ];

//   return (
//     <section id="home" className="min-h-screen relative overflow-hidden flex items-center">
//       <ParticleBackground />

//       {/* Hero Content */}
//       <div className="container mx-auto px-4 relative z-10 pt-16">
//         <div className="text-center">
//           {/* Main Title */}
//           <div className="mb-8 animate-fade-in">
//             <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
//               <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
//                 TechSpark
//               </span>
//               <span className="block text-3xl md:text-4xl mt-2 text-gray-700 dark:text-gray-300">
//                 2K25
//               </span>
//             </h1>
//             <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
//               Igniting Innovation • Inspiring Excellence • Shaping Tomorrow
//             </p>
//           </div>

//           {/* CTA Button */}
//           <div className="mb-12">
//             <button
//               onClick={handleRegisterClick}
//               className="group relative px-12 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl"
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 animate-gradient-x"></div>
//               <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-700 via-purple-700 to-cyan-700 transition-opacity"></div>
//               <span className="relative z-10">Register Now - ₹200</span>
//               <div className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-pulse"></div>
//             </button>
//             <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
//               Early Bird Discount Available • Register Now
//             </p>
//           </div>

//           {/* Countdown Timer */}
//           <div className="mb-12">
//             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//               Event Starts In:
//             </h3>
//             {timeLeft ? (
//               <div className="flex justify-center flex-wrap gap-4">
//                 {Object.entries(timeLeft).map(([unit, value]) => (
//                   <div
//                     key={unit}
//                     className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-white/20 dark:border-gray-700/50 w-20"
//                   >
//                     <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
//                       {value.toString().padStart(2, '0')}
//                     </div>
//                     <div className="text-xs uppercase text-gray-600 dark:text-gray-400">{unit}</div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-xl font-bold text-green-600 dark:text-green-400">
//                 🎉 The Event Has Started!
//               </p>
//             )}
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
//             {stats.map((stat, index) => (
//               <div
//                 key={index}
//                 className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-lg p-6 border border-white/20 dark:border-gray-700/30 hover:bg-white/20 dark:hover:bg-gray-800/50 transition-all"
//               >
//                 <stat.icon className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
//                 <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
//                 <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//         <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Trophy, Camera } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const eventDate = new Date('2025-09-26T09:30:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = eventDate - now;
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000)
        });
      } else setTimeLeft(null);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegisterClick = () =>
    window.open(
      'https://docs.google.com/forms/d/e/1FAIpQLSck20s-8odXSoPJaooG94784sKqnCsNqi2MtXSLdyofETwxMQ/viewform?usp=preview',
      '_blank'
    );

  const handleSelfieUpload = () =>
    window.open(
      'https://docs.google.com/forms/d/e/1FAIpQLScp5N4aXnye_YTEnF2Z3pjPq_EkTPNLG7rxWr-VxrTRCSzhQQ/viewform?usp=header',
      '_blank'
    );

  const stats = [
    { icon: Users, value: '1200+', label: 'Participants' },
    { icon: Trophy, value: 'Trophy', label: 'For Winners' },
    { icon: Calendar, value: '1', label: 'Day' },
    { icon: MapPin, value: '5', label: 'Events' }
  ];

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden flex flex-col justify-between items-center"
    >
      <ParticleBackground />

      <div className="container mx-auto px-4 relative z-10 pt-16">
        <div className="text-center">
          {/* ---- Existing Hero Content ---- */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                TechSpark
              </span>
              <span className="block text-3xl md:text-4xl mt-2 text-gray-700 dark:text-gray-300">
                2K25
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Igniting Innovation • Inspiring Excellence • Shaping Tomorrow
            </p>
          </div>

          <div className="mb-12">
            <button
              onClick={handleRegisterClick}
              className="group relative px-12 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 animate-gradient-x"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-700 via-purple-700 to-cyan-700 transition-opacity"></div>
              <span className="relative z-10">Register Now - ₹200</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-pulse"></div>
            </button>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Early Bird Discount Available • Register Now
            </p>
          </div>

          {/* Countdown */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Event Starts In:
            </h3>
            {timeLeft ? (
              <div className="flex justify-center flex-wrap gap-4">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div
                    key={unit}
                    className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-white/20 dark:border-gray-700/50 w-20"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs uppercase text-gray-600 dark:text-gray-400">
                      {unit}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                🎉 The Event Has Started!
              </p>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-lg p-6 border border-white/20 dark:border-gray-700/30 hover:bg-white/20 dark:hover:bg-gray-800/50 transition-all"
              >
                <stat.icon className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* ---- ✨ New Aesthetic Selfie Section ---- */}
          <div className="relative max-w-3xl mx-auto px-6 py-10 rounded-2xl bg-white/10 dark:bg-gray-800/30 border border-white/20 dark:border-gray-700/30 backdrop-blur-md shadow-xl">
            <div className="flex flex-col items-center text-center space-y-6">
              <Camera className="h-14 w-14 text-blue-500 dark:text-blue-400 animate-pulse" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Selfie Contest
              </h2>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-xl">
                Upload your <strong>selfie, group photo, or any photo</strong>.
                The most attractive and clear picture will win
                <span className="font-semibold text-purple-600 dark:text-purple-400">
                  {' '}awesome prizes & gifts!
                </span>
                <br />
                <span className="block mt-2 text-red-500 dark:text-red-400 font-medium">
                  Note:
                </span>
                The selfie must be taken at the designated selfie points in the
                college garden, and <strong>TechSpark 2K25</strong> must be clearly visible.
              </p>

              <button
                onClick={handleSelfieUpload}
                className="group relative px-10 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 animate-gradient-x"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-700 via-purple-700 to-cyan-700 transition-opacity"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <Camera className="h-5 w-5" /> Upload Your Selfie
                </span>
                <div className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-pulse"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
