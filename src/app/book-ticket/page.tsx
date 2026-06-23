"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send, AlertCircle, Info, User, Phone, MapPin, CalendarDays, Users, BusFront, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";

type BookingFormData = {
  customerName: string;
  mobileNumber: string;
  travelers: string;
  seatType: string;
  berth: string;
  busType: string;
  fromCity: string;
  toCity: string;
  journeyDate: string;
  notes: string;
};

const CITIES = [
  "Rajkot", "Jamnagar", "Junagadh", "Bhavnagar", "Porbandar", 
  "Amreli", "Dwarka", "Veraval", "Somnath", "Una", 
  "Botad", "Morbi", "Gondal", "Jetpur"
];

export default function BookTicket() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<BookingFormData>({
    defaultValues: {
      travelers: "1",
      seatType: "Single Seat",
      busType: "AC",
      fromCity: "",
      toCity: "",
    }
  });

  const seatType = watch("seatType");

  const onSubmit = (data: BookingFormData) => {
    setIsSubmitting(true);
    
    // Format the message
    const message = `
*Premium Bus Ticket Booking Request*
-----------------------------
*Passenger:* ${data.customerName}
*Phone:* ${data.mobileNumber}
*Travelers:* ${data.travelers}
*Route:* ${data.fromCity} to ${data.toCity}
*Date:* ${data.journeyDate}

*Bus Preferences:*
*Type:* ${data.busType}
*Seat:* ${data.seatType}
${data.seatType === "Sleeper" ? `*Berth:* ${data.berth}` : ""}

*Notes:* ${data.notes || "None"}
-----------------------------
Please confirm availability.
    `.trim();

    // Open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919265838104?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 py-12 sm:px-6 lg:px-8 relative">
        
        {/* Background decorative header */}
        <div className="absolute top-0 left-0 w-full h-80 bg-[var(--color-primary)] z-0 rounded-b-[3rem]"></div>
        
        <div className="w-full max-w-4xl relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Book Your Journey</h1>
            <p className="text-lg text-gray-200">Fill out the details below to confirm your ticket instantly.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="w-full bg-white rounded-3xl shadow-[0_20px_60px_rgba(7,27,77,0.12)] border border-gray-100 p-8 sm:p-12"
          >

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Passenger Section */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold tracking-widest text-[var(--color-secondary)] uppercase border-b pb-2">Passenger Information</h3>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        {...register("customerName", { required: "Name is required" })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium placeholder:font-normal placeholder:text-gray-400"
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.customerName && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.customerName.message}</p>}
                  </div>
                  
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="tel"
                        {...register("mobileNumber", { 
                          required: "Mobile required",
                          pattern: { value: /^[0-9]{10}$/, message: "Valid 10 digits required" }
                        })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium placeholder:font-normal placeholder:text-gray-400"
                        placeholder="9876543210"
                      />
                    </div>
                    {errors.mobileNumber && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.mobileNumber.message}</p>}
                  </div>
                </div>
              </div>

              {/* Journey Details Section */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold tracking-widest text-[var(--color-secondary)] uppercase border-b pb-2">Journey Details</h3>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">From City</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)]" size={18} />
                      <select
                        {...register("fromCity", { required: "Origin required" })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium appearance-none cursor-pointer"
                      >
                        <option value="" className="text-gray-400">Select Origin</option>
                        {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                      </select>
                    </div>
                    {errors.fromCity && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.fromCity.message}</p>}
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">To City</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <select
                        {...register("toCity", { required: "Destination required" })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium appearance-none cursor-pointer"
                      >
                        <option value="" className="text-gray-400">Select Destination</option>
                        {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                      </select>
                    </div>
                    {errors.toCity && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.toCity.message}</p>}
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Date of Journey</label>
                    <div className="relative">
                      <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        {...register("journeyDate", { required: "Date required" })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium"
                      />
                    </div>
                    {errors.journeyDate && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.journeyDate.message}</p>}
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Travelers</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <select
                        {...register("travelers")}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 font-medium appearance-none cursor-pointer"
                      >
                        {Array.from({length: 10}, (_, i) => i + 1).map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bus Preferences */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold tracking-widest text-[var(--color-secondary)] uppercase border-b pb-2">Preferences</h3>
                
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Bus Comfort</label>
                    <div className="flex bg-gray-100 p-1.5 rounded-xl">
                      {["AC", "Non-AC"].map(type => (
                        <label key={type} className="flex-1 text-center cursor-pointer relative">
                          <input type="radio" value={type} {...register("busType")} className="peer sr-only" />
                          <div className="py-2.5 px-4 rounded-lg text-sm font-medium text-gray-600 peer-checked:bg-white peer-checked:text-[var(--color-primary)] peer-checked:shadow-sm transition-all">
                            {type}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Seat Type</label>
                    <div className="flex bg-gray-100 p-1.5 rounded-xl">
                      {["Single Seat", "Double Sofa", "Sleeper"].map(type => (
                        <label key={type} className="flex-1 text-center cursor-pointer relative">
                          <input type="radio" value={type} {...register("seatType")} className="peer sr-only" />
                          <div className="py-2.5 px-2 text-[13px] rounded-lg font-medium text-gray-600 peer-checked:bg-white peer-checked:text-[var(--color-primary)] peer-checked:shadow-sm transition-all whitespace-nowrap">
                            {type.split(' ')[0]}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {seatType === "Sleeper" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">Berth Preference</label>
                      <div className="flex bg-gray-100 p-1.5 rounded-xl w-full sm:w-1/2">
                        {["Lower", "Upper"].map(berth => (
                          <label key={berth} className="flex-1 text-center cursor-pointer relative">
                            <input type="radio" value={berth} {...register("berth")} className="peer sr-only" />
                            <div className="py-2.5 px-4 rounded-lg text-sm font-medium text-gray-600 peer-checked:bg-white peer-checked:text-[var(--color-primary)] peer-checked:shadow-sm transition-all">
                              {berth} Berth
                            </div>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Notes & Submit */}
              <div className="pt-4 space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Special Requests</label>
                  <textarea
                    {...register("notes")}
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-secondary)]/50 focus:border-[var(--color-secondary)] transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-800 resize-none text-sm"
                    placeholder="Any specific boarding points or requirements?"
                  ></textarea>
                </div>

                <div className="bg-[var(--color-primary)]/5 border border-[var(--color-primary)]/10 p-4 rounded-xl flex items-start gap-3">
                  <Info className="flex-shrink-0 mt-0.5 text-[var(--color-primary)]" size={20} />
                  <p className="text-sm text-gray-700 leading-relaxed">
                    By confirming, you will be redirected to WhatsApp to complete your booking with our travel agents instantly. No payment required right now.
                  </p>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[var(--color-primary)] hover:bg-[#051336] text-white font-bold py-4.5 px-8 rounded-xl flex items-center justify-center gap-3 transition-all hover:shadow-[0_10px_20px_rgba(7,27,77,0.2)] hover:-translate-y-0.5 active:translate-y-0 text-lg"
                >
                  <Send size={20} className="text-[var(--color-secondary)]" />
                  Confirm on WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
