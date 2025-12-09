import React from 'react';
import { Award, ExternalLink, Shield } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { certifications } from '../data/mock';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Professional Certifications
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Validated expertise through industry-recognized certifications
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={cert.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-lg ${
                        index % 2 === 0
                          ? 'bg-gradient-to-br from-emerald-500/20 to-emerald-400/20'
                          : 'bg-gradient-to-br from-cyan-500/20 to-cyan-400/20'
                      }`}>
                        {index % 2 === 0 ? (
                          <Award className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <Shield className="w-6 h-6 text-cyan-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {cert.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Issuer:</span>
                      <span className={`font-semibold ${
                        index % 2 === 0 ? 'text-emerald-400' : 'text-cyan-400'
                      }`}>
                        {cert.issuer}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Issued:</span>
                      <span className="text-white font-medium">{cert.date}</span>
                    </div>
                    {cert.credentialId && (
                      <div className="flex items-start justify-between">
                        <span className="text-gray-400 text-sm">Credential ID:</span>
                        <span className="text-gray-500 text-xs font-mono text-right max-w-[200px] truncate">
                          {cert.credentialId}
                        </span>
                      </div>
                    )}
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      variant="outline"
                      className={`w-full ${
                        index % 2 === 0
                          ? 'border-emerald-400 text-emerald-400 hover:bg-emerald-400'
                          : 'border-cyan-400 text-cyan-400 hover:bg-cyan-400'
                      } hover:text-black transition-all group/btn`}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
