import React, { useState } from 'react';
import { Building2, MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { experiences } from '../data/mock';

const Experience = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 to-cyan-400"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-6 top-8 w-5 h-5 bg-emerald-400 rounded-full border-4 border-black z-10"></div>

                  <Card className="md:ml-20 bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-2">{exp.position}</h3>
                          <div className="flex flex-wrap items-center gap-3 text-gray-400 mb-3">
                            <div className="flex items-center space-x-2">
                              <Building2 size={16} className="text-emerald-400" />
                              <span className="font-semibold text-emerald-400">{exp.company}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin size={16} />
                              <span className="text-sm">{exp.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar size={16} />
                              <span className="text-sm">{exp.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 mb-4">{exp.description}</p>

                      {expandedId === exp.id && (
                        <div className="mt-4 space-y-4">
                          <div>
                            <h4 className="text-white font-semibold mb-2">Key Responsibilities:</h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, idx) => (
                                <li key={idx} className="text-gray-400 text-sm flex items-start">
                                  <span className="text-emerald-400 mr-2">▹</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-white font-semibold mb-2">Technologies:</h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, idx) => (
                                <Badge
                                  key={idx}
                                  variant="outline"
                                  className="bg-gray-800 border-emerald-400/30 text-emerald-400 hover:bg-emerald-400 hover:text-black transition-colors"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => toggleExpand(exp.id)}
                        className="mt-4 flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <span className="text-sm font-medium">
                          {expandedId === exp.id ? 'Show Less' : 'Show More'}
                        </span>
                        {expandedId === exp.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
