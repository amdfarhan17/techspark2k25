import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

const FloatingRegisterButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleRegisterClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSck20s-8odXSoPJaooG94784sKqnCsNqi2MtXSLdyofETwxMQ/viewform?usp=preview', '_blank');
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleRegisterClick}
        className="group relative flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-2xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 animate-bounce"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse opacity-75"></div>
        <div className="relative flex items-center space-x-2">
          <Zap className="h-5 w-5" />
          <span className="font-semibold hidden sm:inline">Register Now</span>
          <span className="font-semibold sm:hidden">Register</span>
        </div>

        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-active:opacity-20 group-active:animate-ping transition-opacity"></div>
      </button>

      {/* Notification badge */}
      <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
        !
      </div>
    </div>
  );
};

export default FloatingRegisterButton;
