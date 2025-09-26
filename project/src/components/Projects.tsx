import React from 'react';
import { Code, Database, Globe, Trophy, CheckCircle } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      icon: Database,
      title: 'Banking System Testing (Manual + Jira)',
      description: 'Performed manual testing on a simulated banking system, including writing test cases, executing scenarios, and reporting bugs through Jira.',
      technologies: ['Manual Testing', 'Jira', 'Test Cases', 'Bug Reporting'],
      category: 'Testing Project'
    },
    {
      icon: Code,
      title: 'API Testing with Postman',
      description: 'Validated multiple API endpoints, checked request/response integrity, and automated collections for faster regression testing.',
      technologies: ['Postman', 'API Testing', 'Automation', 'Collections'],
      category: 'API Testing'
    },
    {
      icon: Globe,
      title: 'E-commerce Website Testing (Manual + Automation)',
      description: 'Designed and executed test cases for an online shopping platform, applied automation testing with Selenium & Java, and ensured smooth functionality across modules.',
      technologies: ['Selenium', 'Java', 'Manual Testing', 'Automation'],
      category: 'Web Testing'
    },
    {
      icon: Code,
      title: 'Problem-Solving & Coding Exercises',
      description: 'Developed and solved algorithmic problems using C++ and Java with a focus on Object-Oriented Programming principles.',
      technologies: ['C++', 'Java', 'OOP', 'Algorithms'],
      category: 'Programming'
    },
    {
      icon: Trophy,
      title: 'ICPC (International Collegiate Programming Contest)',
      description: 'Participated in ICPC, one of the most prestigious problem-solving and programming competitions in Egypt, gaining strong experience in algorithms, data structures, and competitive programming techniques.',
      technologies: ['C++', 'Algorithms', 'Data Structures', 'Problem Solving'],
      category: 'Competition'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects & Competitions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Practical experience through hands-on projects and competitive programming
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(({ icon: Icon, title, description, technologies, category }, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-lg">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full">
                  {category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-900">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-green-50 text-green-700 rounded-full">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span className="font-semibold">Continuously working on new projects and challenges</span>
          </div>
        </div>
      </div>
    </section>
  );
}