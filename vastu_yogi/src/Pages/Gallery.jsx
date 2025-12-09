

import React from 'react';
import { Link } from 'react-router-dom';

// Replace these with real Vastu-inspired images
const vstImages = {
  img1: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVkcm9vbXxlbnwwfHwwfHx8MA%3D%3D',
  img2: 'https://images.unsplash.com/photo-1685644201646-9e836c398c92?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RGluaW5nJTJCUm9vbXxlbnwwfHwwfHx8MA%3D%3D',
  img3: 'https://images.unsplash.com/photo-1615222599276-3d8149bc51ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8WmVuJTJCTWVkaXRhdGlvbiUyQkNvcm5lcnxlbnwwfHwwfHx8MA%3D%3D',
  img4: 'https://plus.unsplash.com/premium_photo-1703701578931-e8e53000595e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmVhZGluZyUyQk5vb2t8ZW58MHx8MHx8fDA%3D',
  img5: 'https://images.unsplash.com/photo-1674316425776-26dbf1a368eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEJhbGFuY2VkJTJCS2l0Y2hlbnxlbnwwfHwwfHx8MA%3D%3D',
  img6: 'https://images.unsplash.com/photo-1759722665621-7ae933accb69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fExpdmluZyUyQlJvb20lMkJTZWF0aW5nfGVufDB8fDB8fHww',
  img7: 'https://plus.unsplash.com/premium_photo-1684263443153-f2ebe2fb9553?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fENoaWxkJTJCQmVkcm9vbXxlbnwwfHwwfHx8MA%3D%3D',
  img8: 'https://plus.unsplash.com/premium_photo-1664298234478-8331d44c26ee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U3R1ZHklMkJBcmVhfGVufDB8fDB8fHww',
  img9: 'https://images.unsplash.com/photo-1699716102598-0dd5077004c8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};

// Portfolio Card - Elegant Vastu Styling
const PortfolioCard = ({ image, title, subtitle }) => (
  <div className="relative overflow-hidden rounded-xl shadow-xl cursor-pointer group border border-yellow-200/60 bg-white">
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
      style={{ aspectRatio: '4 / 3' }}
    />
    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition duration-500"></div>
    <div className="absolute bottom-0 left-0 p-6 text-white">
      <h3 className="text-2xl font-semibold font-serif drop-shadow-lg">{title}</h3>
      <p className="text-sm opacity-90 drop-shadow-md">{subtitle}</p>
    </div>
  </div>
);

const Gallery = () => {
  const portfolio = [
    { image: vstImages.img1, title: 'Harmonious Bedroom', subtitle: 'Restful Sleep & Energy Flow' },
    { image: vstImages.img2, title: 'Family Dining Room', subtitle: 'Warmth & Connection' },
    { image: vstImages.img3, title: 'Meditation Corner', subtitle: 'Tranquility & Balance' },
    { image: vstImages.img4, title: 'Reading Space', subtitle: 'Focus & Calm Aura' },
    { image: vstImages.img5, title: 'Balanced Kitchen', subtitle: 'Health & Prosperity' },
    { image: vstImages.img6, title: 'Living Room', subtitle: 'Positive Social Harmony' },
    { image: vstImages.img7, title: 'Child Bedroom', subtitle: 'Growth & Joy' },
    { image: vstImages.img8, title: 'Study Area', subtitle: 'Academic Success' },
    { image: vstImages.img9, title: 'Outdoor Garden', subtitle: 'Natural Energy Flow' },
  ];

  return (
    <div className="pt-24 bg-linear-to-b from-yellow-50 to-yellow-100/40 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-yellow-800 mb-4">
            Spaces that Radiate Harmony
          </h1>
          <p className="text-lg md:text-xl text-yellow-700 max-w-3xl mx-auto">
            Explore our Vastu-infused designs created to balance energy, elevate peace, and enhance well-being.
          </p>
        </header>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <PortfolioCard key={index} {...item} />
          ))}
        </div>

        {/* Achievements */}
        <section className="mt-20 bg-white shadow-xl p-12 rounded-2xl border border-yellow-200/60">
          <h2 className="text-4xl font-serif font-bold text-center text-yellow-800 mb-12">
            Transforming Lives Through Vastu
          </h2>
          <div className="flex flex-col sm:flex-row justify-around items-center gap-10 text-center">
            <div>
              <p className="text-6xl font-bold text-yellow-700">100+</p>
              <p className="text-gray-700 mt-2 text-lg">Happy Families</p>
            </div>
            <div>
              <p className="text-6xl font-bold text-yellow-700">250+</p>
              <p className="text-gray-700 mt-2 text-lg">Projects Completed</p>
            </div>
            <div>
              <p className="text-6xl font-bold text-yellow-700">15+</p>
              <p className="text-gray-700 mt-2 text-lg">Years Expertise</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            to="/about#contact"
            className="inline-block px-12 py-4 bg-yellow-700 text-white font-bold tracking-wide rounded-full shadow-xl hover:bg-yellow-800 transition duration-300 text-lg uppercase"
          >
            Book Your Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
