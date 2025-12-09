import React from 'react';
import { Mail, Linkedin, Github, Heart, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                {personalInfo.name.split(' ')[0]}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Senior Software Developer specializing in building exceptional digital experiences with cutting-edge technologies.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['About', 'Experience', 'Expertise', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        const element = document.getElementById(item.toLowerCase());
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-gray-400 hover:text-emerald-400 transition-colors text-sm"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4 mb-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-3 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
              <p className="text-gray-400 text-sm">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {personalInfo.email}
                </a>
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} {personalInfo.name}. Made with{' '}
              <Heart size={14} className="inline text-red-500" fill="currentColor" /> in Canada
            </p>
            <button
              onClick={scrollToTop}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 p-3 rounded-lg text-white hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-emerald-500/50"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
