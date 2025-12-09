import React from 'react';
import { LuPhone, LuMapPin, LuMail, LuClock } from 'react-icons/lu';

const Contact = () => {
  return (
    <div className="pt-24 bg-linear-to-b from-yellow-50 to-yellow-100/40 min-h-screen">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-5xl">

        {/* Header */}
        <header className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold font-serif text-gray-800 mb-4">Contact Us</h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            We're here to guide you towards a harmonious and prosperous living space.
          </p>
        </header>

        {/* Contact Info Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-yellow-600 flex flex-col items-center text-center">
            <LuPhone className="w-10 h-10 text-green-700 mb-3" />
            <h3 className="text-lg font-bold text-gray-800 mb-1">Phone</h3>
            <p className="text-gray-600 text-base">9999740001</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-yellow-600 flex flex-col items-center text-center">
            <LuMail className="w-10 h-10 text-green-700 mb-3" />
            <h3 className="text-lg font-bold text-gray-800 mb-1">Email</h3>
            <p className="text-gray-600 text-base">nitlhomes@gmail.com</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-yellow-600 flex flex-col items-center text-center">
            <LuMapPin className="w-10 h-10 text-green-700 mb-3" />
            <h3 className="text-lg font-bold text-gray-800 mb-1">Location</h3>
            <p className="text-gray-600 text-base">Dehradun, Uttarakhand</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-yellow-600 flex flex-col items-center text-center">
            <LuClock className="w-10 h-10 text-green-700 mb-3" />
            <h3 className="text-lg font-bold text-gray-800 mb-1">Working Hours</h3>
            <p className="text-gray-600 text-base">Mon - Sun: 9:00 AM - 8:00 PM</p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="bg-white p-8 md:p-14 rounded-2xl shadow-xl border-t-8 border-green-700">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-green-700 mb-4">Send Us a Message</h2>
          <p className="text-center text-gray-600 text-base md:text-lg mb-10 max-w-xl mx-auto">
            Fill out the form below and we will get back to you shortly.
          </p>

          <form className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">* Full Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">* Email Address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">* Mobile Number</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">* Your Message</label>
              <textarea
                rows="5"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="px-12 py-3.5 bg-yellow-600 text-gray-900 font-bold rounded-full shadow-lg hover:bg-yellow-700 transition duration-300 text-lg tracking-wide"
              >
                Send Message
              </button>
            </div>
          </form>
        </section>

        {/* Location Map */}
        <section className="mt-16">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-6">Find Us on the Map</h2>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 h-80">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.5759575905254!2d78.032191!3d30.316495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929993fbec3db%3A0xb9c4790997a4f39e!2sDehradun!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Contact;

