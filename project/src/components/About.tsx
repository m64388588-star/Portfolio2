import React from 'react';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Meticulous attention to detail in every test case and bug report.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with development teams to ensure quality delivery.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Implementing cutting-edge testing methodologies and tools.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality software products.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A dedicated Software Testing Engineer with a passion for quality assurance and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              As a passionate Software Testing Engineer from Fayoum, I started my studies in 2024 and have 
              been dedicated to mastering comprehensive test strategies that ensure robust, reliable, and 
              user-friendly applications. My expertise spans across manual testing, test automation, and 
              quality assurance processes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I have successfully contributed to various projects including banking systems and e-commerce 
              platforms, always maintaining the highest standards of quality and 
              attention to detail.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My approach combines technical expertise with strong problem-solving skills, enabling me to 
              identify potential issues early in the development cycle and work collaboratively with 
              teams to deliver exceptional software products.
            </p>
          </div>

          <div className="relative">
            <img
              src="/WhatsApp Image 2025-09-25 at 22.48.28_d2c344f9.jpg"
              alt="Mohamed Elsayed at EGPC"
              className="w-full rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-2xl"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}