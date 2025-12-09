import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { LuHouse, LuClipboardList, LuBrush, LuLampDesk, LuToilet, LuCookingPot, LuMapPin, LuLeaf, LuFlower2, LuFileCheck } from "react-icons/lu";

const services = [
  { icon: LuClipboardList, title: "Architectural Services", desc: "Complete architectural planning aligned with Vastu Shastra." },
  { icon: LuBrush, title: "Interior Drawing", desc: "Precision interior layout drawings based on Vastu principles." },
  { icon: LuLampDesk, title: "Interior Design", desc: "Elegant, Vastu-compliant interior design for all spaces." },
  { icon: LuFlower2, title: "Puja Room Design", desc: "Pure, spiritual, and energy-balanced puja room planning." },
  { icon: LuToilet, title: "Washroom Vastu", desc: "Correct placement of washrooms to avoid negative energy." },
  { icon: LuCookingPot, title: "Kitchen Vastu", desc: "Perfect kitchen alignment for health, prosperity, and harmony." },
  { icon: LuMapPin, title: "Plot Purchase Vastu", desc: "Expert guidance to help you select an auspicious plot." },
  { icon: LuLeaf, title: "Plot Aura", desc: "Energetic scanning of land/plot before purchase or construction." },
  { icon: LuFlower2, title: "Plot Puja", desc: "Traditional Vastu rituals for peaceful beginning of construction." },
  { icon: LuFileCheck, title: "Material Quality Inspection", desc: "On-site inspection of construction material for safety & quality." },
];

const Services = () => {
  return (
    <div className="pt-24 bg-[#f9f5ec] min-h-screen font-serif text-gray-800">
      {/* Header */}
      <section className="text-center mb-16 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0b422b] mb-3 tracking-wide">
          Our Vastu Services
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          We offer a wide range of premium Vastu solutions designed to balance energy,
          enhance harmony, and bring prosperity into your home or workspace.
        </p>
      </section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
        {services.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-7 border-b-4 border-yellow-600 hover:shadow-2xl transition duration-300"
          >
            <item.icon className="w-12 h-12 text-[#0b422b] mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-900">{item.title}</h3>
            <p className="text-gray-700 leading-relaxed text-base">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div className="bg-[#0b422b] text-white text-center py-10 px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Need Vastu Consultation?</h2>
        <p className="text-lg mb-6">Call us today and transform your home with positive energy.</p>
        <div className="inline-flex items-center gap-3 bg-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg shadow-xl">
          Contact Us: 9999740001
        </div>
        <p className="mt-4 text-sm opacity-90">📍 Dehradun</p>
      </div>
    </div>
  );
};

export default Services;