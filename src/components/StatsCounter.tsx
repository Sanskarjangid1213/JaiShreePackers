'use client';

import { useState, useEffect, useRef } from 'react';
import { Users, Smile, Truck, Award, PersonStanding } from 'lucide-react';

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    clients: 0,
    happyClients: 0,
    deliveries: 0,
    awards: 0
  });
  const ref = useRef<HTMLDivElement>(null);

  const targetCounts = {
    clients: 1400,
    happyClients: 1530,
    deliveries: 1800,
    awards: 150
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;

    const counters = Object.keys(targetCounts) as (keyof typeof targetCounts)[];
    
    counters.forEach((key) => {
      const targetValue = targetCounts[key];
      const increment = targetValue / steps;
      let currentValue = 0;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        currentValue += increment;
        
        if (step >= steps) {
          currentValue = targetValue;
          clearInterval(timer);
        }

        setCounts(prev => ({
          ...prev,
          [key]: Math.floor(currentValue)
        }));
      }, stepTime);
    });
  }, [isVisible]);

  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      count: counts.clients,
      label: "Total Clients",
      suffix: "+"
    },
    {
      icon: <Smile className="h-8 w-8" />,
      count: counts.happyClients,
      label: "Happy Clients",
      suffix: "+"
    },
    {
      icon: <Truck className="h-8 w-8" />,
      count: counts.deliveries,
      label: "Successful Deliveries",
      suffix: "+"
    },
    {
      icon: <PersonStanding className="h-8 w-8" />,
      count: counts.awards,
      label: "Man Power",
      suffix: ""
    }
  ];

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Our Achievements
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Years of excellence in packing and moving services with thousands of satisfied customers
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-8 card-hover">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <div className="text-white">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.count.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;