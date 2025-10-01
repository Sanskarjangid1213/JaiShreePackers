import { Phone, Mail, MapPin, Clock, Truck } from "lucide-react";
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="bg-dark-900/90 backdrop-blur-sm border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4 ">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-full">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Jai Shree</h3>
                <p className="text-blue-400 text-sm">Packers & Movers</p>
              </div>
            </div>
            <p className="text-gray-300">
              Professional packing and moving services across India. Your
              trusted partner for safe and reliable relocations.
            </p>
          </div>
          {/* Contact Info */}
          <div className="space-y-4 w-64">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">+91 98293 01225</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <a href="mailto:Jaishreepackersmovers1225@gmail.com" className="text-gray-300 break-all whitespace-normal">
                  Jaishreepackersmovers1225@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-blue-400 mt-1" />
                <span className="text-gray-300">
                  27°00'15.5"N 75°46'12.7"E
                  <br />
                  Rajasthan, India
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <div className="space-y-2">
              <p className="text-gray-300">• Home Relocation</p>
              <p className="text-gray-300">• Office Moving</p>
              <p className="text-gray-300">• Car Transportation</p>
              <p className="text-gray-300">• Packing Services</p>
              <p className="text-gray-300">• Storage Solutions</p>
            </div>
          </div>
          {/* Working Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Working Hours</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-400" />
                <div className="text-gray-300">
                  <p>Mon - Sat: 8:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Jai Shree Packers & Movers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
