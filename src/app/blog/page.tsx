import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, User, ArrowRight, Clock, Truck, Home, Package, Car } from 'lucide-react';
import Link from 'next/link';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Tips for a Stress-Free Home Relocation",
      excerpt: "Moving to a new home doesn't have to be overwhelming. Follow these expert tips to make your relocation smooth and organized.",
      image: "https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Jai Shree Team",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Home Moving",
      icon: <Home className="h-4 w-4" />
    },
    {
      id: 2,
      title: "How to Pack Fragile Items Like a Professional",
      excerpt: "Learn the professional techniques used by our packers to ensure your delicate items arrive safely at your new destination.",
      image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Packing Expert",
      date: "March 10, 2024",
      readTime: "7 min read",
      category: "Packing Tips",
      icon: <Package className="h-4 w-4" />
    },
    {
      id: 3,
      title: "Office Relocation: Minimizing Business Downtime",
      excerpt: "Discover strategies to relocate your office efficiently while keeping business operations running smoothly.",
      image: "https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Business Solutions",
      date: "March 5, 2024",
      readTime: "6 min read",
      category: "Office Moving",
      icon: <Truck className="h-4 w-4" />
    },
    {
      id: 4,
      title: "Car Transportation: What You Need to Know",
      excerpt: "Complete guide to safely transporting your vehicle to your new location with GPS tracking and insurance coverage.",
      image: "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Transport Team",
      date: "February 28, 2024",
      readTime: "4 min read",
      category: "Vehicle Transport",
      icon: <Car className="h-4 w-4" />
    },
    {
      id: 5,
      title: "Moving Checklist: 8 Weeks Before Your Move",
      excerpt: "A comprehensive timeline and checklist to help you plan your move step by step, ensuring nothing is forgotten.",
      image: "https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Planning Expert",
      date: "February 20, 2024",
      readTime: "8 min read",
      category: "Planning",
      icon: <Home className="h-4 w-4" />
    },
    {
      id: 6,
      title: "Storage Solutions: When You Need Extra Space",
      excerpt: "Learn about our secure storage facilities and when temporary storage might be the perfect solution for your move.",
      image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      author: "Storage Team",
      date: "February 15, 2024",
      readTime: "5 min read",
      category: "Storage",
      icon: <Package className="h-4 w-4" />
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
              Moving <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Expert tips, guides, and insights to make your next move smooth and successful
            </p>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden card-hover"
                >
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                        {post.icon}
                        <span>{post.category}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-400 mb-3 space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-xl font-bold text-white mb-3 line-clamp-2">
                      {post.title}
                    </h2>
                    
                    <p className="text-gray-300 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-blue-400">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                      
                      <button className="text-blue-400 font-medium flex items-center space-x-1 hover:text-blue-300 transition-colors">
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Stay Updated
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Get the latest moving tips and guides delivered to your inbox
              </p>
              
              <div className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  />
                  <button className="btn-primary">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Move?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get a free quote for your next relocation
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center space-x-2">
              <span>Get Free Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}