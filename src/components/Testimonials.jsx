import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { testimonials } from '../data/mock';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Testimonials
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              What colleagues and managers say about working with me
            </p>
          </div>

          <div className="relative">
            <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
              <CardContent className="p-8 md:p-12">
                <Quote className="w-12 h-12 text-emerald-400 mb-6" />
                
                <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">
                  "{currentTestimonial.text}"
                </p>

                <div className="flex items-center justify-between border-t border-gray-700 pt-6">
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1">{currentTestimonial.name}</h4>
                    <p className="text-emerald-400 font-semibold mb-1">{currentTestimonial.position}</p>
                    <p className="text-gray-400 text-sm mb-2">{currentTestimonial.company}</p>
                    <p className="text-gray-500 text-xs">{currentTestimonial.relationship} • {currentTestimonial.date}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-center mt-8 space-x-4">
              <Button
                onClick={prevTestimonial}
                variant="outline"
                size="icon"
                className="bg-gray-800 border-gray-700 hover:bg-emerald-400 hover:border-emerald-400 hover:text-black transition-all"
              >
                <ChevronLeft size={20} />
              </Button>
              
              <div className="text-gray-400 text-sm">
                {currentIndex + 1} / {testimonials.length}
              </div>
              
              <Button
                onClick={nextTestimonial}
                variant="outline"
                size="icon"
                className="bg-gray-800 border-gray-700 hover:bg-emerald-400 hover:border-emerald-400 hover:text-black transition-all"
              >
                <ChevronRight size={20} />
              </Button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-emerald-400 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
