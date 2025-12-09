import React from 'react';
import { Award, Briefcase, Code } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { personalInfo } from '../data/mock';

const About = () => {
  const stats = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      label: 'Years Experience',
      value: personalInfo.yearsExperience
    },
    {
      icon: <Code className="w-8 h-8" />,
      label: 'Projects Completed',
      value: personalInfo.projectsCompleted
    },
    {
      icon: <Award className="w-8 h-8" />,
      label: 'Companies Worked',
      value: personalInfo.companiesWorked
    }
  ];

  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Crafting Digital Solutions
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                {personalInfo.summary}
              </p>
              <p className="text-gray-400 leading-relaxed">
                With extensive experience across multiple Canadian tech companies, I specialize in building scalable, 
                AI-driven applications that solve real-world problems. My expertise spans full-stack development, 
                cloud architecture, and cutting-edge AI integration.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20"
                >
                  <CardContent className="p-6 flex items-center space-x-4">
                    <div className="text-emerald-400">{stat.icon}</div>
                    <div>
                      <div className="text-3xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold text-white mb-6">Core Competencies</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-emerald-400 font-semibold mb-3">Technical Leadership</h4>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• Software Engineering</li>
                  <li>• System Architecture</li>
                  <li>• Performance Optimization</li>
                  <li>• Project Management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-cyan-400 font-semibold mb-3">AI & Innovation</h4>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• AI Integration</li>
                  <li>• LLM Implementation</li>
                  <li>• Intelligent Systems</li>
                  <li>• Automation Solutions</li>
                </ul>
              </div>
              <div>
                <h4 className="text-emerald-400 font-semibold mb-3">Full-Stack Development</h4>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• Frontend Development</li>
                  <li>• Backend Systems</li>
                  <li>• Cloud Deployment</li>
                  <li>• DevOps & CI/CD</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
