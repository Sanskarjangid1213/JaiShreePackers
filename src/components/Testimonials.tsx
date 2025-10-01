import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Delhi to Mumbai",
      rating: 5,
      text: "Excellent service! They handled our entire household move with great care. Everything arrived safely and on time. Highly recommended!",
      service: "Home Relocation"
    },
    {
      name: "Priya Sharma",
      location: "Bangalore to Pune",
      rating: 5,
      text: "Professional team and very reasonable pricing. They packed everything perfectly and the delivery was prompt. Great experience overall.",
      service: "Office Moving"
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad to Chennai",
      rating: 5,
      text: "Best packers and movers I've ever used. They took care of my car transportation as well. Everything was handled professionally.",
      service: "Vehicle Transport"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real experiences from our satisfied customers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl card-hover relative"
            >
              <div className="absolute top-4 right-4 text-blue-400">
                <Quote className="h-6 w-6" />
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-white/20 pt-4">
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <p className="text-blue-400 text-sm">{testimonial.location}</p>
                <p className="text-gray-400 text-sm">{testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;