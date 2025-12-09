
import React from 'react';
import { LuFeather, LuShield, LuTarget, LuUser, LuWrench } from 'react-icons/lu';
import { FaCheckCircle } from 'react-icons/fa';
import Logo from "../assets/vastu.png";

const ServiceCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-7 rounded-xl shadow-md hover:shadow-xl transition duration-300 border-b-4 border-yellow-600">
    <Icon className="w-10 h-10 mb-4 text-green-700" />
    <h3 className="text-xl font-bold mb-2 text-gray-800 font-serif">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const About = () => {
  const services = [
    { icon: LuShield, title: 'Residential Vastu', description: 'Comprehensive Vastu consultation for homes and apartments to ensure harmony and prosperity.' },
    { icon: LuTarget, title: 'Space Planning', description: 'Layout and architectural guidance based on ancient Vastu principles for perfect energy balance.' },
    { icon: LuUser, title: 'Personalized Guidance', description: 'Tailored Vastu advice based on your needs, lifestyle, and architectural limitations.' },
    { icon: LuWrench, title: 'Remedial Solutions', description: 'Effective Vastu remedies without major construction changes.' },
  ];

  const contactFormRef = React.useRef(null);
  const servicesRef = React.useRef(null);

  React.useEffect(() => {
    if (window.location.hash === '#contact' && contactFormRef.current) {
      contactFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (window.location.hash === '#services' && servicesRef.current) {
      servicesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="pt-24 bg-cream min-h-screen bg-[#f7f3e9]">
      <div className="container mx-auto px-4 py-12 md:py-16">

        {/* Header */}
        <header className="text-center mb-14">
          {/* <LuFeather className="w-16 h-16 mx-auto mb-4 text-yellow-600" /> */}
          <img src={Logo} alt="Logo" className="w-16 h-16 mx-auto mb-4 rounded-2xl text-yellow-600" />
          <h1 className="text-4xl md:text-5xl font-extrabold font-serif text-gray-800 mb-3">
            About Vastu by Yogis
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-light">
            Transforming spaces, enriching lives through balance and harmony
          </p>
        </header>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 border-b-4 border-green-700 inline-block pb-1 font-serif">
              Our Mission & Vision
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              At Vastu by Yogis, our mission is to bring peace, prosperity, and positive transformation
              into every living space. We believe your home should reflect harmony and natural energy flow.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              With 15+ years of expertise and over 250 successful projects, we help families and individuals
              unlock happiness, clarity, and growth using ancient Vastu principles applied with modern sensibility.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-xl border-l-8 border-yellow-600">
            <h3 className="text-2xl font-bold text-green-700 mb-5 font-serif">Why Choose Us?</h3>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-yellow-600 mt-1 mr-3" />
                15+ Years of Professional Vastu Expertise
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-yellow-600 mt-1 mr-3" />
                Personalized Vastu Solutions for Every Lifestyle
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-yellow-600 mt-1 mr-3" />
                Modern Approach with Traditional Accuracy
              </li>
            </ul>
          </div>
        </section>

        {/* Services */}
        <section ref={servicesRef} id="services" className="mb-20">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-900 mb-12 font-serif">
            Our Comprehensive Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section ref={contactFormRef} id="contact" className="bg-white p-10 md:p-16 rounded-xl shadow-2xl border-t-8 border-green-700">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-green-700 mb-4 font-serif">
            Book Your Consultation
          </h2>
          <p className="text-center text-gray-600 text-lg mb-10 max-w-xl mx-auto">
            Ready to transform your home? Fill the form below and we'll reach out shortly.
          </p>

          <form className="max-w-xl mx-auto space-y-8">
            <div>
              <label className="block text-sm font-semibold text-gray-800">* Full Name</label>
              <input
                type="text"
                required
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800">* Email Address</label>
              <input
                type="email"
                required
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800">* Project Details</label>
              <textarea
                rows="5"
                required
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="w-full md:w-2/3 px-10 py-3.5 font-bold text-lg rounded-full shadow-lg bg-yellow-600 text-gray-900 hover:bg-yellow-700 transition tracking-wider uppercase"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        </section>

      </div>
    </div>
  );
};

export default About;