
import { useState } from "react";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Send,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your contact API here
    console.log("Contact Form:", formData);
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      value: "hello@yourtravel.com",
      link: "mailto:hello@yourtravel.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+977 9800000000",
      link: "tel:+9779800000000",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Biratnagar, Nepal",
      link: null,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold tracking-wider uppercase text-emerald-600">
            Get In Touch
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-5">
            Let's Plan Your Next
            <span className="text-emerald-600"> Adventure.</span>
          </h2>

          <p className="text-gray-500 leading-7">
            Have questions or need help planning your journey?
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* Contact Information */}
          <div className="lg:col-span-2 bg-gray-900 rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6">
                <MessageCircle className="text-emerald-400" size={24} />
              </div>

              <h3 className="text-2xl font-bold mb-3">
                Let's Talk Travel
              </h3>

              <p className="text-gray-400 leading-7 mb-10">
                Whether you need travel inspiration or assistance
                with your itinerary, we're just a message away.
              </p>

              <div className="space-y-7">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                        <Icon size={20} className="text-emerald-400" />
                      </div>

                      <div>
                        <p className="text-sm text-gray-400 mb-1">
                          {item.title}
                        </p>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="font-medium hover:text-emerald-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-sm mb-3">
                  Want to explore more?
                </p>

                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 text-emerald-400 font-semibold hover:gap-3 transition-all"
                >
                  Explore Destinations
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Send Us a Message
            </h3>

            <p className="text-gray-500 text-sm mb-8">
              Fill out the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us how we can help..."
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 outline-none resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
