"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Clock, MapPin, Star, ThumbsUp, Users, Bus, Calendar, HeartHandshake, Phone } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function HomeContent() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center justify-center pt-32 pb-20 bg-gradient-to-br from-[#020b22] via-[#051336] to-[#0a276b] overflow-hidden">
        {/* Abstract Premium Background Elements */}
        <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[var(--color-secondary)]/20 via-transparent to-transparent" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            
            {/* Left Content Area */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="w-full lg:w-1/2 max-w-2xl"
            >
              <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
                Premium Bus Travel Across Gujarat
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg md:text-xl mb-8 text-gray-300 leading-relaxed">
                Safe, Comfortable & Reliable Travel Solutions for Tours, Events, Religious Trips and Group Transportation.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-5 mt-8">
                <Link 
                  href="/book-ticket" 
                  className="bg-[var(--color-secondary)] hover:bg-yellow-500 text-[var(--color-primary)] px-8 py-4 rounded-full font-extrabold text-lg md:text-xl text-center transition-all shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.6)] hover:-translate-y-1 border-2 border-transparent hover:border-white"
                >
                  Book Ticket Now
                </Link>
                <a 
                  href="https://wa.me/919265838104" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-black/40 backdrop-blur-lg border-2 border-white/30 hover:bg-white/20 hover:border-white/60 text-white px-8 py-4 rounded-full font-bold text-lg md:text-xl text-center transition-all flex items-center justify-center gap-3 shadow-xl hover:-translate-y-1"
                >
                  <svg className="w-6 h-6 text-green-400" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  WhatsApp Us
                </a>
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-10 flex flex-wrap gap-3 items-center">
                {[
                  { icon: ShieldCheck, text: "Safe Journey" },
                  { icon: Bus, text: "AC & Non-AC" },
                  { icon: Users, text: "Pro Drivers" },
                  { icon: Clock, text: "On-Time" }
                ].map((feature, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-default"
                  >
                    <feature.icon size={18} className="text-[var(--color-secondary)]" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Image Area - 100% Uncropped Framework */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2 relative aspect-square max-w-[600px] mx-auto z-10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-white/10 group"
            >
              <Image
                src="/hero-bus-branded.png"
                alt="Luxury Bus"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              {/* Premium overlay to blend with the text side slightly */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/40 to-transparent mix-blend-multiply opacity-50 group-hover:opacity-20 transition-opacity duration-700" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Popular Routes Marquee Section */}
      <div className="bg-[#051336] py-4 overflow-hidden border-b-2 border-[var(--color-secondary)]/30 relative shadow-inner z-20">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[1, 2].map((set) => (
            <div key={set} className="flex items-center justify-around gap-12 px-6">
              {[
                "Rajkot", "Jamnagar", "Junagadh", "Bhavnagar", "Porbandar", 
                "Amreli", "Dwarka", "Veraval", "Somnath", "Una", 
                "Botad", "Morbi", "Gondal", "Jetpur"
              ].map((city, idx) => (
                <div key={`${set}-${idx}`} className="flex items-center gap-3 group cursor-default">
                  <MapPin size={20} className="text-[var(--color-secondary)] group-hover:scale-125 transition-transform" />
                  <span className="text-gray-200 font-semibold text-lg whitespace-nowrap tracking-wider group-hover:text-white transition-colors">{city}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 ml-9"></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About Us */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        {/* Subtle Decorative Backgrounds */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--color-secondary)]/5 blur-3xl"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--color-primary)]/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-primary)] mb-6 tracking-tight">
              Setting the Standard in Passenger Travel
            </motion.h2>
            <motion.div variants={fadeIn} className="w-24 h-1.5 bg-[var(--color-secondary)] mx-auto mb-8 rounded-full"></motion.div>
            <motion.p variants={fadeIn} className="text-xl text-gray-600 leading-relaxed">
              Ramkrupa Travels is Gujarat's most trusted name in passenger transportation. With over 15 years of dedicated service, we have redefined road travel by combining luxury, unwavering safety standards, and absolute punctuality. Your journey is our responsibility.
            </motion.p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          >
            {[
              { number: "15+", label: "Years Experience" },
              { number: "10k+", label: "Happy Travelers" },
              { number: "50+", label: "Luxury Coaches" },
              { number: "100%", label: "Safety Record" }
            ].map((stat, idx) => (
              <motion.div 
                variants={fadeIn} 
                key={idx} 
                className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-500"
              >
                <h3 className="text-4xl md:text-5xl font-black text-[var(--color-primary)] mb-3">{stat.number}</h3>
                <p className="text-[var(--color-secondary)] font-bold uppercase tracking-widest text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--color-primary)] mb-4">Our Services</h2>
            <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of specialized transportation services tailored to meet your specific travel requirements.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { title: "Wedding Transportation", image: "/services/wedding.png", icon: HeartHandshake, desc: "Luxury bus arrangements for marriage functions and guests." },
              { title: "Religious Tours", image: "/services/religious.png", icon: MapPin, desc: "Comfortable travel for pilgrimage and temple visits." },
              { title: "Group Tours", image: "/services/group.png", icon: Users, desc: "Customized transportation for groups and organizations." },
              { title: "Family Trips", image: "/services/family.png", icon: Calendar, desc: "Safe and comfortable travel for family vacations." },
              { title: "Corporate Travel", image: "/services/corporate.png", icon: CheckCircle2, desc: "Employee and business transportation solutions." },
              { title: "Picnic Tours", image: "/services/picnic.png", icon: MapPin, desc: "Affordable and enjoyable transportation packages." }
            ].map((service, idx) => (
              <motion.div key={idx} variants={fadeIn} className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(7,27,77,0.12)] transition-all duration-300 border border-gray-100 group overflow-hidden flex flex-col hover:-translate-y-1">
                <div className="relative w-full h-56 overflow-hidden">
                  <Image src={service.image} alt={service.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/80 via-transparent to-transparent opacity-60"></div>
                </div>
                <div className="p-8 flex-1 flex flex-col relative bg-white">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 shadow-[0_4px_20px_rgba(0,0,0,0.08)] group-hover:bg-[var(--color-primary)] transition-colors absolute -top-7 right-8 border border-gray-50">
                    <service.icon className="text-[var(--color-secondary)] group-hover:text-white transition-colors" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-primary)] mt-2 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-[var(--color-primary)] mb-4">Popular Routes</h2>
              <div className="w-20 h-1.5 bg-[var(--color-secondary)] mb-6"></div>
              <p className="text-lg text-gray-600 max-w-xl">
                Connecting major cities across Gujarat with daily regular services and custom tour options.
              </p>
            </div>
            <Link href="/book-ticket" className="text-[var(--color-primary)] font-bold hover:text-[var(--color-secondary)] transition-colors flex items-center gap-2">
              Book a Ticket <span className="text-xl">→</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-4">
            {["Rajkot", "Jamnagar", "Junagadh", "Bhavnagar", "Porbandar", "Amreli", "Dwarka", "Veraval", "Somnath", "Una", "Botad", "Morbi", "Gondal", "Jetpur"].map((city, idx) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-[var(--color-background)] border border-gray-200 px-6 py-3 rounded-full font-medium text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors cursor-default shadow-sm"
              >
                {city}
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Why Choose Us */}
      <section className="py-24 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--color-primary)] mb-4">Why Choose Us</h2>
            <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6"></div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { text: "Safe Travel", icon: ShieldCheck },
              { text: "Experienced Drivers", icon: Users },
              { text: "Affordable Pricing", icon: ThumbsUp },
              { text: "Timely Service", icon: Clock },
              { text: "24/7 Support", icon: Phone },
              { text: "Clean & Hygienic", icon: CheckCircle2 },
              { text: "Trusted Service", icon: ShieldCheck },
              { text: "Customer Satisfaction", icon: Star }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeIn} className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center gap-4">
                <item.icon className="text-[var(--color-secondary)]" size={32} />
                <span className="font-bold text-[var(--color-primary)]">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--color-primary)] mb-4">Customer Reviews</h2>
            <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-[var(--color-background)] p-8 rounded-2xl shadow-sm border border-gray-100 relative"
              >
                <div className="flex text-[var(--color-secondary)] mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"Excellent service and comfortable journey. The bus was clean and on time. Highly recommended for family trips."</p>
                <div className="font-bold text-[var(--color-primary)]">- Happy Customer</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
