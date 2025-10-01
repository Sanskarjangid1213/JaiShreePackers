import { Truck, Shield, Clock, Star } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Home Relocation",
      description: "Complete household shifting services with professional packing and safe transportation."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Packing",
      description: "Premium quality packing materials and expert techniques to ensure item safety."
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "On-Time Delivery",
      description: "Guaranteed timely delivery with real-time tracking and regular updates."
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Premium Service",
      description: "5-star rated service with 100% customer satisfaction guarantee."
    }
  ];

  const whyChooseUs = [
    "5+ Years of Experience",
    "Trained & Verified Staff",
    "Insurance Coverage",
    "24/7 Customer Support",
    "GPS Tracking",
    "Competitive Pricing"
  ];

  return (
    <>
      {/* Services Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive moving solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl card-hover"
              >
                <div className="text-blue-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose Jai Shree Packers & Movers?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We are committed to providing the best moving experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-lg card-hover flex items-center space-x-3"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-full">
                  <Star className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;