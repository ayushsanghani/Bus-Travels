"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Clock, MapPin, Star, ThumbsUp, Users, Bus, Calendar, HeartHandshake, Phone, Award } from "lucide-react";
import BookingSection from "./BookingSection";
import ContactSection from "@/components/shared/ContactSection";
import ServicesSection from "@/components/shared/ServicesSection";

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
                  href="tel:+919265838104" 
                  className="bg-black/40 backdrop-blur-lg border-2 border-white/30 hover:bg-white/20 hover:border-white/60 text-white px-8 py-4 rounded-full font-bold text-lg md:text-xl text-center transition-all flex items-center justify-center gap-3 shadow-xl hover:-translate-y-1"
                >
                  <Phone className="w-6 h-6 text-green-400" />
                  Call Now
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

      <BookingSection />

      {/* About Us */}
      <section id="about" className="py-16 lg:py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -skew-x-12 transform origin-top translate-x-20 z-0"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-secondary)]/5 rounded-full blur-3xl z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/services/group.png"
                  alt="Ramkrupa Travels Team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/40 to-transparent"></div>
              </div>
              
              {/* Floating Experience Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-8 -right-8 bg-[var(--color-primary)] text-white p-8 rounded-3xl shadow-xl border-4 border-white"
              >
                <div className="text-center">
                  <span className="block text-5xl font-black text-[var(--color-secondary)] mb-1">15+</span>
                  <span className="font-bold tracking-widest uppercase text-xs text-gray-300">Years of<br/>Excellence</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="w-full lg:w-1/2"
            >
              <motion.div variants={fadeIn} className="flex items-center gap-3 mb-4">
                <div className="w-10 h-1 bg-[var(--color-secondary)]"></div>
                <span className="text-[var(--color-primary)] font-bold tracking-widest uppercase text-sm">About Ramkrupa Travels</span>
              </motion.div>
              
              <motion.h2 variants={fadeIn} className="text-4xl lg:text-5xl font-bold text-[var(--color-primary)] mb-6 leading-tight">
                Gujarat's Most Trusted Passenger Transport
              </motion.h2>
              
              <motion.p variants={fadeIn} className="text-lg text-gray-600 mb-8 leading-relaxed">
                We have redefined road travel by combining luxury, unwavering safety standards, and absolute punctuality. Your journey is not just a route we cover; it is a promise we deliver.
              </motion.p>
              
              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  { icon: ShieldCheck, title: "100% Safety Record", desc: "Rigorous protocols & maintenance" },
                  { icon: Award, title: "Premium Comfort", desc: "Luxury coaches with top amenities" },
                  { icon: Users, title: "Expert Drivers", desc: "Highly trained professionals" },
                  { icon: Clock, title: "On-Time Departures", desc: "Respecting your valuable time" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-background)] flex items-center justify-center flex-shrink-0 text-[var(--color-secondary)]">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[var(--color-primary)] mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Services */}
      <ServicesSection />

      {/* Routes */}
      <section id="routes" className="py-16 bg-white relative">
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
      <section className="py-16 lg:py-20 bg-white">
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

      {/* Contact Section */}
      <ContactSection hideInfo={true} />
    </div>
  );
}
