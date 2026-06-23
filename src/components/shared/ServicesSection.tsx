"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HeartHandshake, MapPin, Users, Calendar, CheckCircle2 } from "lucide-react";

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

export default function ServicesSection({ isStandalone = false }: { isStandalone?: boolean }) {
  return (
    <section id="services" className={`${isStandalone ? '' : 'py-16 bg-[var(--color-background)]'} relative`}>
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
  );
}
