import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Award, Truck, Heart, CheckCircle, Target } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: "2021", event: "Founded Jai Shree Packers & Movers" },
    { year: "2022", event: "Expanded to 5 major cities" },
    { year: "2023", event: "Reached 1000+ successful relocations" },
    { year: "2024", event: "Introduced GPS tracking system" },
    { year: "2025", event: "Launched premium packing services" },
    // { year: "2024", event: "2500+ happy customers served" }
  ];

  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Customer First",
      description: "Every decision we make is centered around customer satisfaction and experience."
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Reliability",
      description: "We deliver on our promises with consistent quality and timely service delivery."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Excellence",
      description: "Continuous improvement and attention to detail in every aspect of our service."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Team Work",
      description: "Our skilled and dedicated team works together to ensure seamless operations."
    }
  ];

  return (
    <div className="min-h-screen bg-dark-gradient">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              About <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your trusted partner in making relocations smooth, safe, and stress-free across India
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-300 mb-6">
                  Founded in 2021, Jai Shree Packers & Movers began as a small family business with a simple mission: 
                  to make moving easier and more affordable for everyone. What started with a single truck and a 
                  commitment to excellent service has grown into one of the most trusted moving companies in the region.
                </p>
                <p className="text-lg text-gray-300 mb-6">
                  Over the years, we have successfully completed thousands of relocations, earning the trust of 
                  families and businesses across multiple cities. Our growth is a testament to our unwavering 
                  commitment to customer satisfaction and service excellence.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">5+</div>
                    <div className="text-gray-300">Years Experience</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">1600+</div>
                    <div className="text-gray-300">Happy Customers</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Our team at work"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Key milestones in our growth and success story
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl card-hover">
                  <div className="text-2xl font-bold gradient-text mb-3">{milestone.year}</div>
                  <p className="text-gray-300">{milestone.event}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl card-hover"
                >
                  <div className="text-blue-400 mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-300">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Target className="h-8 w-8 text-blue-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                </div>
                <p className="text-gray-300 text-lg">
                  To provide exceptional packing and moving services that exceed customer expectations 
                  while maintaining the highest standards of safety, reliability, and professionalism. 
                  We strive to make every relocation a positive and stress-free experience.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <Award className="h-8 w-8 text-blue-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                </div>
                <p className="text-gray-300 text-lg">
                  To become the most trusted and preferred packing and moving company in India, 
                  known for our innovative solutions, customer-centric approach, and commitment 
                  to making relocations seamless for every family and business.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}