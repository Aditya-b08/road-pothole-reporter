import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Camera, Map as MapIcon, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-12 pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden rounded-3xl bg-road-black text-white px-6">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt="Bengaluru Road"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-road-black via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-3xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-road-yellow text-road-black px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest"
          >
            <AlertTriangle size={16} />
            Civic Safety First
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tighter leading-none"
          >
            ROAD POTHOLE <br />
            <span className="text-road-yellow">REPORTER</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-300 max-w-xl mx-auto font-medium"
          >
            Help improve road safety by reporting potholes instantly. Your reports go directly to the municipal authority.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <Link
              to="/report"
              className="bg-road-yellow text-road-black px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
            >
              <Camera size={20} />
              Report a Pothole
            </Link>
            <Link
              to="/map"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
            >
              <MapIcon size={20} />
              View Map
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 px-4">
        {[
          {
            icon: Camera,
            title: "Snap & Report",
            desc: "Take a photo of the road damage and upload it in seconds."
          },
          {
            icon: MapIcon,
            title: "Auto Location",
            desc: "We automatically capture the GPS coordinates for precise reporting."
          },
          {
            icon: ShieldCheck,
            title: "Track Progress",
            desc: "Monitor the status of your reports from pending to fixed."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * i }}
            className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-road-yellow transition-colors">
              <feature.icon className="text-road-black" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-neutral-500 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="bg-road-yellow rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-road-black tracking-tight">READY TO MAKE A DIFFERENCE?</h2>
          <p className="text-road-black/70 font-medium">Join thousands of citizens making our roads safer every day.</p>
        </div>
        <Link
          to="/report"
          className="bg-road-black text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:gap-4 transition-all whitespace-nowrap"
        >
          Start Reporting <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
