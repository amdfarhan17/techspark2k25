import React from 'react';
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Events', href: '#events' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Coordinators', href: '#coordinators' }
  ];

  const eventLinks = [
    { name: 'Mind Mashup', href: '#events' },
    { name: 'Paper Presentation', href: '#events' },
    { name: 'Error Erasers', href: '#events' },
    { name: 'Sketch-To-Script', href: '#events' },
    { name: 'Free Fire', href: '#events' }
  ];

  const supportLinks = [
    // { name: 'Gallery', href: '#gallery' },
    { name: 'FAQs', href: '#faqs' },
    // { name: 'Sponsors', href: '#sponsors' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, url: '', color: 'hover:text-blue-600' },
    { icon: Twitter, url: '', color: 'hover:text-blue-400' },
    { icon: Instagram, url: '', color: 'hover:text-pink-600' },
    { icon: Linkedin, url: '', color: 'hover:text-blue-700' },
    { icon: Github, url: '', color: 'hover:text-gray-900 dark:hover:text-white' }
  ];

  const handleRegisterClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSck20s-8odXSoPJaooG94784sKqnCsNqi2MtXSLdyofETwxMQ/viewform?usp=preview', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <Zap className="h-10 w-10 text-blue-400" />
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">TechSpark 2025</h3>
                  <p className="text-gray-400 text-sm">Igniting Innovation</p>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                Join us for the most exciting tech symposium of the year! Experience innovation, 
                compete in challenges, network with peers, and win amazing prizes.
              </p>

              <button
                onClick={handleRegisterClick}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-medium mb-6"
              >
                Register Now - ₹200
              </button>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <Mail className="h-4 w-4" />
                  <span>techspark2025@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <Phone className="h-4 w-4" />
                  <span>+91 90427 81006</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <MapPin className="h-4 w-4" />
                  <span>Arignar Anna College, Krishnagi TamilNadu 635115</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Events */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Events</h4>
              <ul className="space-y-3">
                {eventLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Support</h4>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors flex items-center group"
                    >
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Media */}
              <div className="mt-8">
                <h5 className="text-sm font-semibold mb-4 text-gray-300">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 bg-gray-800 rounded-lg text-gray-400 ${social.color} transition-all hover:bg-gray-700 hover:-translate-y-1`}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
              <p className="text-gray-400">
                Get the latest updates about TechSpark 2025, new events, and announcements.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>© {currentYear} TechSpark 2025. Made with</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span><a href="https://amdfarhan.netlify.app/">©Farhan</a></span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="/code-of-conduct" className="text-gray-400 hover:text-white transition-colors">
                Code of Conduct
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
