"use client";

import { MapPin, Navigation } from "lucide-react";

const GoogleMap = () => {
  const location = {
    lat: 27.0042976,
    lng: 75.770193,
    address: "Rajasthan, India",
    label: "Jai Shree Packers & Movers",
  };

  // Embed URL without requiring API key
  const mapUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}&output=embed`;

  // Open Google Maps in a new tab
  const openInGoogleMaps = () => {
    window.open(
      `https://www.google.com/maps?q=${location.lat},${location.lng}`,
      "_blank"
    );
  };

  return (
    <section className="py-16 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Find Us Here</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Visit our office or get directions to your location
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Our Location</h3>
              <div className="flex items-center text-blue-100">
                <MapPin className="h-4 w-4 mr-2" />
                <span>{location.address}</span>
              </div>
            </div>
            <button
              onClick={openInGoogleMaps}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-2"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </button>
          </div>

          {/* Map */}
          <div className="relative h-96">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={location.label}
              className="w-full h-full"
            ></iframe>

            {/* Overlay Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full">
              <div className="bg-blue-600 text-white p-2 rounded-lg shadow-lg relative">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-medium text-sm">{location.label}</span>
                </div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-600"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
