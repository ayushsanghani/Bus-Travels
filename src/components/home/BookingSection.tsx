"use client";

import BookingForm from "@/components/shared/BookingForm";

export default function BookingSection() {
  return (
    <section id="book-ticket" className="py-16 lg:py-20 bg-gray-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-primary)]/5 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-secondary)]/10 rounded-full blur-3xl z-0 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary)] mb-4 tracking-tight">Book Your Journey</h2>
          <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">Fill out the details below to confirm your ticket instantly with our travel agents.</p>
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
