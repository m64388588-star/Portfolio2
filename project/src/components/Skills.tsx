import React from 'react';
import { Code, Smartphone, Globe, Database, Settings, Users, TestTube } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: TestTube,
      title: 'Software Testing',
      skills: [
        'Manual Testing (Test cases, Test scenarios, Bug reporting)',
        'Automation Testing (writing and executing automated test scripts)',
        'API Testing using Postman',
        'Defect Tracking and Project Management with Jira (applied in a real project for a banking system)'
      ]
    },
    {
      icon: Code,
      title: 'Automation Tools',
      skills: [
        'Selenium WebDriver',
        'TestNG / JUnit',
        'Maven',
        'Git & GitHub for version control'
      ]
    },
    {
      icon: Database,
      title: 'Programming Languages & Concepts',
      skills: [
        'C++ (Problem-solving and algorithmic thinking)',
        'Java (Object-Oriented Programming, data structures, automation frameworks)',
        'Strong Problem-Solving skills using multiple programming languages'
      ]
    },
    {
      icon: Users,
      title: 'Soft Skills',
      skills: [
        'Analytical thinking and attention to detail',
        'Collaboration with cross-functional teams',
        'Adaptability and continuous learning'
      ]
    },
    {
      icon: Settings,
      title: 'Languages',
      skills: [
        'Arabic: Native',
        'English: Intermediate (working proficiency)'
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive expertise across various testing domains and technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map(({ icon: Icon, title, skills }, index) => (
            <div
              key={title}
              className="bg-green-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-lg mr-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              </div>

              <div className="space-y-3">
                {skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm leading-relaxed">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-green-50 text-green-700 rounded-full">
            <span className="font-semibold">Continuously learning and adapting to new technologies</span>
          </div>
        </div>
      </div>
    </section>
  );
}