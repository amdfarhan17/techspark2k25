import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: 'What is the registration fee for TechSpark 2025?',
      answer: 'The registration fee is ₹200 per person, which covers participation in any two events, certificates, refreshments, and exclusive TechSpark merchandise.'
    },
    {
      question: 'How many members can be in a team?',
      answer: 'Team size varies by event: Quiz Competition (2 members), PPT Presentation (2-4 members), Debugging Challenge (2 members), Figma to Code (2 members), and Free Fire (4 members).'
    },
    {
      question: 'Will certificates be provided to all participants?',
      answer: 'Yes! All registered participants will receive certificates of participation. Winners will receive special recognition certificates and medals.'
    },
    {
      question: 'What should I bring on the event day?',
      answer: 'Please bring: valid photo ID proof, registration confirmation (digital/printed), laptop or Phone,  and enthusiasm to learn and compete! '
    },
    {
      question: 'Can I participate in multiple events?',
      answer: 'Yes! You can participate in any two events, but please ensure there are no time conflicts in the schedule. The registration fee of ₹200 covers participation in events you choose to join.'
    },
    {
      question: 'What happens if I can\'t attend after registering?',
      answer: 'Registration fees are non-refundable.'
    },
    {
      question: 'Will food be provided during the event?',
      answer: 'Yes! Your registration includes complimentary lunch & snacks. We cater to various dietary preferences including vegetarian, vegan, and non-veg.'
    }
  ];

  return (
    <section id="faqs" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Got questions? We've got answers! Find everything you need to know about TechSpark 2025.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-all hover:shadow-xl"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </h3>
                  </div>
                  {openFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                <div className={`transition-all duration-300 ease-in-out ${
                  openFAQ === index 
                    ? 'max-h-96 opacity-100' 
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                  <div className="px-6 pb-4">
                    <div className="pl-8 border-l-2 border-blue-600 dark:border-blue-400">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Still Have Questions */}
        <div className="text-center mt-16 p-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <HelpCircle className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Still Have Questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Can't find what you're looking for? Our team is here to help!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-medium"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
