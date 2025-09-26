import React from 'react';
import { TestTube, Code, Database, Settings, Target } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: TestTube,
      title: 'Manual Testing',
      description: 'Writing and executing test cases, detecting and reporting bugs, and ensuring the product meets requirements.',
      features: [
        'Test case design and execution',
        'Bug detection and reporting',
        'Requirements validation',
        'User acceptance testing'
      ]
    },
    {
      icon: Code,
      title: 'Automation Testing',
      description: 'Developing and running automated test scripts using Selenium and Java to improve testing efficiency and coverage.',
      features: [
        'Selenium WebDriver automation',
        'Java-based test frameworks',
        'Regression test automation',
        'CI/CD integration'
      ]
    },
    {
      icon: Database,
      title: 'API Testing',
      description: 'Validating APIs with Postman, ensuring reliable communication between software components.',
      features: [
        'REST API validation',
        'Postman collections',
        'Request/Response testing',
        'API automation'
      ]
    },
    {
      icon: Settings,
      title: 'Bug Tracking & Project Management',
      description: 'Using Jira for test management, bug tracking, and reporting (applied in real projects such as banking systems).',
      features: [
        'Jira project management',
        'Bug lifecycle management',
        'Test execution tracking',
        'Reporting and analytics'
      ]
    },
    {
      icon: Target,
      title: 'Problem Solving with Programming',
      description: 'Applying strong algorithmic and coding skills in C++ and Java to analyze, solve, and optimize complex software issues.',
      features: [
        'Algorithmic problem solving',
        'C++ and Java expertise',
        'Code optimization',
        'Complex issue analysis'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive software testing and quality assurance services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, description, features }, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-lg mb-4">
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-900">Key Features:</h4>
                <ul className="space-y-1">
                  {features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-green-50 text-green-700 rounded-full">
            <span className="font-semibold">Ready to help ensure your software quality</span>
          </div>
        </div>
      </div>
    </section>
  );
}