'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Home, Building, Car, Package, ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Home Relocation Services",
      description: "Professional packing and moving for your household items with complete safety and care.",
      icon: <Home className="h-12 w-12" />,
      image: "https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      gradient: "from-blue-600/80 to-purple-600/80"
    },
    {
      title: "Office Relocation",
      description: "Seamless office moving services to minimize downtime and ensure business continuity.",
      icon: <Building className="h-12 w-12" />,
      image: "https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      gradient: "from-purple-600/80 to-pink-600/80"
    },
    {
      title: "Vehicle Transportation",
      description: "Safe and secure car and bike transportation across the country with GPS tracking.",
      icon: <Car className="h-12 w-12" />,
      image: "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      gradient: "from-indigo-600/80 to-blue-600/80"
    },
    {
      title: "Professional Packing",
      description: "Expert packing services using premium quality materials for maximum protection.",
      icon: <Package className="h-12 w-12" />,
      image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      gradient: "from-cyan-600/80 to-blue-600/80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const goToPrevious = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <section className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Text */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 mt-6">
            Your Trusted <span className="gradient-text">Moving Partner</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Professional packing and moving services across India. We make your relocation smooth, safe, and stress-free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary inline-flex items-center space-x-2">
              <span>Get Free Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="tel:+919829301225" className="btn-secondary inline-flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative h-96 md:h-[500px] overflow-hidden rounded-2xl shadow-2xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="relative h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center max-w-3xl px-6">
                    <div className="flex justify-center mb-6 text-white">
                      {slide.icon}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{slide.title}</h2>
                    <p className="text-lg md:text-xl opacity-90">{slide.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-200 backdrop-blur-sm"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-200 backdrop-blur-sm"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;