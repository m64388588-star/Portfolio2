import React from 'react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Software Testing Engineer',
      company: 'Self-Learning & Projects',
      location: 'Fayoum, Egypt',
      period: '2024 - Present',
      description: 'Focused on learning and applying software testing methodologies through practical projects including banking systems and e-commerce platforms.',
      achievements: [
        'Completed manual testing of banking system with comprehensive test cases',
        'Implemented API testing using Postman for multiple endpoints',
        'Applied automation testing with Selenium and Java for e-commerce platform',
        'Participated in ICPC programming competition gaining algorithmic skills'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A journey of continuous growth and excellence in software quality assurance
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                  <p className="text-xl text-blue-600 font-semibold mb-2">{exp.company}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">{exp.description}</p>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900">Key Achievements:</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}