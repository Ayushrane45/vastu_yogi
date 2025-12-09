
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaStar, FaHeart } from 'react-icons/fa';
import { motion } from "motion/react"

// --- Replace these with your real images or import statements ---
const IMAGES = {
  bg: 'https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?auto=format&fit=crop&w=1920&q=80',
  heroIllustration: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
  bed: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  zen: 'https://images.unsplash.com/photo-1597228986273-33b60fe1fc88?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8WmVuJTIwTWVkaXRhdGlvbiUyMENvcm5lfGVufDB8fDB8fHww',
  dining: 'https://images.unsplash.com/photo-1739168167615-2e87983bbeeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEJhbGFuY2VkJTIwRGluaW5nJTIwQXJlYXxlbnwwfHwwfHx8MA%3D%3D',
  shelf: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
};

const FeatureCard = ({ Icon, title, children }) => (
  <motion.article
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="relative bg-white/85 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-xl border-t-4 border-amber-300"
  >
    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-amber-50 ring-1 ring-amber-200 mb-4">
      <Icon className="w-6 h-6 text-amber-600" />
    </div>
    <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{children}</p>
  </motion.article>
);

const GalleryCard = ({ src, title, subtitle }) => (
  <motion.div whileHover={{ scale: 1.03 }} className="overflow-hidden rounded-xl shadow-lg">
    <img src={src} alt={title} className="w-full h-48 object-cover" />
    <div className="p-4 bg-white">
      <h4 className="font-medium text-gray-800">{title}</h4>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  </motion.div>
);

const Home = () => {
  const features = [
    {
      Icon: FaCheckCircle,
      title: 'Balance & Harmony',
      text:
        'Subtle changes to layout, color and element placement that encourage smoother energy flow and a calm atmosphere.',
    },
    {
      Icon: FaStar,
      title: 'Prosperity & Success',
      text: 'Guided placement of entrances, workspaces and focal elements that align intention with opportunity.',
    },
    {
      Icon: FaHeart,
      title: 'Well-being & Health',
      text: 'Natural materials, light balance and rhythm in design to support physical and mental wellness.',
    },
  ];

  const gallery = [
    { src: IMAGES.bed, title: 'Harmonious Bedroom', subtitle: 'Soothing palette & symmetry' },
    { src: IMAGES.zen, title: 'Zen Meditation Corner', subtitle: 'Dedicated calm space' },
    { src: IMAGES.dining, title: 'Balanced Dining Area', subtitle: 'Flow & social warmth' },
    { src: IMAGES.shelf, title: 'Vastu Shelf Design', subtitle: 'Mindful storage & focus' },
  ];

  return (
    <div className="min-h-screen relative font-sans text-gray-800">
      {/* background */}
      <div
        className="absolute inset-0 bg-cover bg-center -z-10"
        style={{ backgroundImage: `linear-gradient(rgba(255,250,242,0.6), rgba(255,250,242,0.6)), url('${IMAGES.bg}')` }}
        aria-hidden
      />

      {/* subtle texture / grain */}
      <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-transparent to-white/30 mix-blend-multiply -z-10" />

      

      <main className="container mx-auto mt-20 px-6 pb-24">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-6">
          <div className="md:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold leading-tight text-gray-900 mt-5"
            >
              Transform your home with
              <span className="block text-amber-600">ancient wisdom and modern design</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mt-6 text-gray-600 max-w-xl"
            >
              Vastu-aligned interiors that nurture health, invite abundance, and create peaceful living — handcrafted guidance for each room.
            </motion.p>

            <motion.div className="mt-8 flex flex-col sm:flex-row gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 bg-amber-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-amber-500"
              >
                Book a Consultation
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-3 border bg-amber-600 text-white border-amber-200 px-6 py-3 rounded-full hover:bg-amber-500"
              >
                View Projects
              </Link>
            </motion.div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 inline-flex items-center justify-center ring-1 ring-amber-100">
                  <FaCheckCircle className="text-amber-600 w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Holistic Approach</div>
                  <div className="text-xs text-gray-500">Personalized plans</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 inline-flex items-center justify-center ring-1 ring-amber-100">
                  <FaStar className="text-amber-600 w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Trusted Experts</div>
                  <div className="text-xs text-gray-500">Experienced consultants</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 inline-flex items-center justify-center ring-1 ring-amber-100">
                  <FaHeart className="text-amber-600 w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Well-being</div>
                  <div className="text-xs text-gray-500">Design for life</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-amber-50 bg-white">
              <img src={IMAGES.heroIllustration} alt="Vastu Illustration" className="w-full h-[420px] object-cover" />
            </div>
          </motion.div>
        </section>

        {/* FEATURES */}
        <section className="mt-20">
          <div className="text-center">
            <h2 className="text-3xl font-serif font-bold text-gray-900">Ancient wisdom for modern living</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Practical Vastu recommendations — room-by-room, purpose-by-purpose.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} Icon={f.Icon} title={f.title}>
                {f.text}
              </FeatureCard>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="mt-20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Featured transformations</h3>
              <p className="text-sm text-gray-500">Selected projects that balance function and beauty.</p>
            </div>
            <Link to="/gallery" className="text-sm text-amber-600 hover:underline">View all</Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((g, i) => (
              <GalleryCard key={i} {...g} />
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mt-20 bg-linear-to-r from-amber-50 to-white rounded-2xl p-10 shadow-lg">
          <div className="md:flex items-center justify-between">
            <div>
              <h4 className="text-2xl font-serif font-bold">Ready to bring harmony into your home?</h4>
              <p className="mt-2 text-gray-600">Book a one-on-one Vastu consultation tailored for your space.</p>
            </div>
            <div className="mt-6 md:mt-0">
              <Link to="/contact" className="inline-flex items-center gap-3 bg-amber-600 text-white px-6 py-3 rounded-full shadow hover:bg-amber-500">Schedule Now</Link>
            </div>
          </div>
        </section>

        {/* <footer className="mt-20 text-center text-sm text-gray-500 pb-12">© {new Date().getFullYear()} VastuMandir • Crafted with care</footer> */}
      </main>
    </div>
  );
};

export default Home;
