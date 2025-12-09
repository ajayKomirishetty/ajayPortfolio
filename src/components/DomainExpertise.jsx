import React from 'react';
import { CreditCard, ShoppingCart, Scale, Sparkles, MessageSquare, Layers } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const DomainExpertise = () => {
  const domains = [
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: 'Payment Processing',
      description: 'Expert integration of payment gateways including Bambora, Afterpay, eWAY, and SecurePay. Built secure transaction systems handling high-volume payment processing.',
      company: 'GGK Technologies & Lexop',
      gradient: 'from-emerald-500 to-emerald-400'
    },
    {
      icon: <ShoppingCart className="w-10 h-10" />,
      title: 'eCommerce Solutions',
      description: 'Developed scalable eCommerce platforms with microservices architecture, RESTful APIs, and seamless third-party integrations for enhanced shopping experiences.',
      company: 'GGK Technologies',
      gradient: 'from-cyan-500 to-cyan-400'
    },
    {
      icon: <Scale className="w-10 h-10" />,
      title: 'Debt Collection Platform',
      description: 'Led development of sophisticated debt collection and payment negotiation systems with comprehensive user tracking, backend auditing, and AI-powered chatbot assistance.',
      company: 'Lexop',
      gradient: 'from-emerald-500 to-emerald-400'
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'UI Prototyping & Deployment',
      description: 'Built AI-driven project deployment platform similar to bolt.new, enabling rapid prototyping with intelligent decision-making and automated CI/CD pipelines.',
      company: 'Codalio',
      gradient: 'from-cyan-500 to-cyan-400'
    },
    {
      icon: <MessageSquare className="w-10 h-10" />,
      title: 'AI Chatbot Development',
      description: 'Architected AI-powered chat applications for legal professionals with real-time messaging, stream-based token transfer, and multi-LLM integration (OpenAI, Perplexity, Gemini).',
      company: 'Alexi',
      gradient: 'from-emerald-500 to-emerald-400'
    },
    {
      icon: <Layers className="w-10 h-10" />,
      title: 'Document Processing',
      description: 'Implemented enterprise-grade document processing system handling 10,000+ simultaneous uploads with parallel processing, LLM analysis, and automated summarization.',
      company: 'Alexi',
      gradient: 'from-cyan-500 to-cyan-400'
    }
  ];

  return (
    <section id="expertise" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Domain Expertise
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Specialized knowledge across diverse industries and cutting-edge technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((domain, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 group"
              >
                <CardContent className="p-6">
                  <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${domain.gradient} bg-opacity-20 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">{domain.icon}</div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {domain.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {domain.description}
                  </p>
                  
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-emerald-400 text-xs font-medium">{domain.company}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DomainExpertise;
