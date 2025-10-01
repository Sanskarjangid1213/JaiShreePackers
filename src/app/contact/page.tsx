"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    from: "",
    to: "",
    date: "",
    service: "",
    message: "",
  });

  const services = [
    "Home Relocation",
    "Office Moving",
    "Car Transportation",
    "Packing Services",
    "Storage Solutions",
    "Local Shifting",
    "Long Distance Moving",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendToWhatsApp = () => {
    const { name, phone, email, from, to, date, service, message } = formData;

    if (!name || !phone || !from || !to || !service) {
      alert(
        "Please fill in all required fields (Name, Phone, From, To, Service)"
      );
      return;
    }

    const whatsappMessage = `🏠 *New Enquiry - Jai Shree Packers & Movers*

👤 *Name:* ${name}
📞 *Phone:* ${phone}
📧 *Email:* ${email || "Not provided"}

📍 *From:* ${from}
📍 *To:* ${to}
📅 *Preferred Date:* ${date || "Flexible"}
🚛 *Service:* ${service}

💬 *Message:*
${message || "No additional message"}

*Please provide a free quote for this relocation.*`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/9829301225?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToWhatsApp();
  };

  return (
    <div className="min-h-screen bg-dark-gradient">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to move? Get in touch for a free quote and expert
              consultation
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl w-full">
              <h2 className="text-3xl font-bold text-white mb-6">
                Get Free Quote
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Your phone number"
                      required
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Moving From *
                    </label>
                    <input
                      type="text"
                      name="from"
                      value={formData.from}
                      onChange={handleInputChange}
                      placeholder="Current location"
                      required
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Moving To *
                    </label>
                    <input
                      type="text"
                      name="to"
                      value={formData.to}
                      onChange={handleInputChange}
                      placeholder="Destination"
                      required
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Service Type *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm appearance-none"
                    >
                      <option
                        value=""
                        disabled
                        className="text-gray-400 cursor-pointer"
                      >
                        Select a service
                      </option>
                      {services.map((service) => (
                        <option
                          key={service}
                          value={service}
                          className="text-black cursor-pointer"
                        >
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Any specific requirements or questions..."
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Contact Information
                </h2>
                <p className="text-lg text-gray-300 mb-8">
                  Get in touch with us for a free quote and consultation.
                  We're here to make your move smooth and stress-free.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl w-full">
                  <div className="bg-blue-600 p-3 rounded-full flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Phone Number
                    </h3>
                    <p className="text-gray-300">+91 98293 01225</p>
                    <p className="text-sm text-gray-400">
                      Available 24/7 for emergency moves
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl w-full break-words">
                  <div className="bg-blue-600 p-3 rounded-full flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 break-words">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Email Address
                    </h3>
                    <p className="text-gray-300 break-words">
                      <a
                        href="mailto:Jaishreepackersmovers1225@gmail.com"
                        className="hover:text-blue-400 transition-colors break-all whitespace-normal"
                      >
                        Jaishreepackersmovers1225@gmail.com
                      </a>
                    </p>
                    <p className="text-sm text-gray-400">
                      We'll respond within 2 hours
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl w-full">
                  <div className="bg-blue-600 p-3 rounded-full flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Office Location
                    </h3>
                    <p className="text-gray-300 break-words">
                      27°00'15.5"N 75°46'12.7"E
                    </p>
                    <p className="text-gray-300">Rajasthan, India</p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl w-full">
                  <div className="bg-blue-600 p-3 rounded-full flex-shrink-0">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Working Hours
                    </h3>
                    <p className="text-gray-300">Mon - Sat: 8:00 AM - 8:00 PM</p>
                    <p className="text-gray-300">Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Quick Call Button */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl text-center">
                <h3 className="text-xl font-bold text-white mb-3">
                  Need Immediate Assistance?
                </h3>
                <a
                  href="tel:+919829301225"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 inline-flex items-center justify-center space-x-2"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
