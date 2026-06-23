"use client";

import { motion } from "framer-motion";
import ServicesSection from "@/components/shared/ServicesSection";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-20">
      {/* Header Section */}
      <div className="bg-[var(--color-primary)] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Our Services</h1>
            <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              We provide premium, reliable, and comfortable travel solutions for every occasion. Explore our specialized services below.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="-mt-12 relative z-20 pb-24">
        <ServicesSection isStandalone={true} />
      </div>
    </div>
  );
}
