import React from 'react';
import { GraduationCap, Award as AwardIcon } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { education, certifications } from '../data/mock';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Education & Certifications
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <GraduationCap className="mr-3 text-emerald-400" />
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu) => (
                  <Card
                    key={edu.id}
                    className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-emerald-500 transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                        <Badge className="bg-emerald-400 text-black">{edu.year}</Badge>
                      </div>
                      <p className="text-emerald-400 font-semibold mb-1">{edu.institution}</p>
                      <p className="text-gray-400 text-sm">{edu.location}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <AwardIcon className="mr-3 text-cyan-400" />
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <Card
                    key={cert.id}
                    className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-cyan-500 transition-all duration-300"
                  >
                    <CardContent className="p-4">
                      <h4 className="text-white font-semibold mb-1">{cert.title}</h4>
                      <div className="flex items-center justify-between">
                        <p className="text-cyan-400 text-sm">{cert.issuer}</p>
                        <p className="text-gray-400 text-xs">{cert.date}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
