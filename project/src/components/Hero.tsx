import React from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Mohamed
                <span className="block text-blue-600">Elsayed</span>
              </h1>
              <p className="text-xl text-gray-600 font-medium">
                Software Testing Engineer
              </p>
              <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
                From Fayoum, Egypt - Passionate about ensuring software quality through comprehensive 
                testing strategies, automation, and continuous improvement. Started my journey in 2024 
                and dedicated to delivering exceptional user experiences.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </button>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">1+</div>
                <div className="text-sm text-gray-500">Year Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">2024</div>
                <div className="text-sm text-gray-500">Started Studies</div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/WhatsApp Image 2025-09-25 at 23.11.52_caf9157a.jpg"
                alt="Mohamed Elsayed"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-green-600/20 to-blue-600/20 rounded-2xl transform rotate-3 scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-green-600/10 to-blue-600/10 rounded-2xl transform -rotate-2 scale-110"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </div>
    </section>
  );
}