import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { skills } from '../data/mock';

const Skills = () => {
  const allSkills = [
    ...skills.languages.map(s => ({ ...s, category: 'Language' })),
    ...skills.frameworks.map(s => ({ ...s, category: 'Framework' })),
    ...skills.databases.map(s => ({ ...s, category: 'Database' })),
    ...skills.devops.map(s => ({ ...s, category: 'DevOps' })),
    ...skills.ai.map(s => ({ ...s, category: 'AI/ML' }))
  ];

  const categories = [
    { title: 'Languages', data: skills.languages, color: 'from-emerald-500 to-emerald-400' },
    { title: 'Frameworks & Libraries', data: skills.frameworks, color: 'from-cyan-500 to-cyan-400' },
    { title: 'Databases', data: skills.databases, color: 'from-emerald-500 to-emerald-400' },
    { title: 'DevOps & Cloud', data: skills.devops, color: 'from-cyan-500 to-cyan-400' },
    { title: 'AI & Machine Learning', data: skills.ai, color: 'from-emerald-500 to-emerald-400' }
  ];

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          <div className="space-y-12">
            {categories.map((category, index) => (
              <div key={index}>
                <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.data.map((skill, idx) => (
                    <Badge
                      key={idx}
                      className={`bg-gradient-to-r ${category.color} text-black font-semibold px-6 py-3 text-base hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105 cursor-default`}
                    >
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
