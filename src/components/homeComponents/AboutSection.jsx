
import { ArrowRight, Compass, MapPin, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  const stats = [
    { icon: MapPin, value: "100+", label: "Destinations" },
    { icon: Globe2, value: "25+", label: "Countries" },
    { icon: Compass, value: "500+", label: "Trips Planned" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image Section */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl h-[420px] lg:h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
                alt="Beautiful mountain travel destination"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 md:right-[-24px] bg-white shadow-xl rounded-2xl p-5 max-w-[210px]">
              <div className="flex items-center gap-2 mb-2">
                <Compass className="text-emerald-600" size={20} />
                <span className="text-sm font-semibold text-gray-800">
                  Your Next Adventure
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Discover new places and create unforgettable memories.
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div>
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-emerald-600 mb-4">
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Making Every Journey
              <span className="text-emerald-600"> Worth Remembering.</span>
            </h2>

            <p className="text-gray-600 text-base md:text-lg leading-8 mb-5">
              We believe every journey should be exciting, meaningful, and
              effortless. Our platform helps you discover amazing destinations
              and plan trips that match your interests and travel style.
            </p>

            <p className="text-gray-500 leading-7 mb-8">
              From exploring hidden gems to organizing your entire itinerary,
              we bring everything together to make your travel planning
              experience simple and enjoyable.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-7 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div key={index}>
                    <Icon size={22} className="text-emerald-600 mb-3" />
                    <h3 className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
