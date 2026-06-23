"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Clock, ShieldCheck, AlertCircle } from "lucide-react";

type ContactFormData = {
  name: string;
  mobile: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true);
    
    const textMessage = `
*New Website Inquiry*
-----------------------------
*Name:* ${data.name}
*Phone:* ${data.mobile}
*Subject:* ${data.subject}

*Message:*
${data.message}
-----------------------------
    `.trim();

    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/919265838104?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    setIsSubmitting(false);
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header Section */}
      <div className="bg-[var(--color-primary)] py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Get In Touch</h1>
            <div className="w-20 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Have questions or need custom travel arrangements? Our dedicated support team is available 24/7 to assist you.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 pb-24">
        <div className="grid lg:grid-cols-5 gap-8">
          
          {/* Contact Information & Map (Left/Top Side) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Info Card */}
            <div className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100">
              <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[var(--color-primary)]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Our Location</h4>
                    <p className="text-gray-600 leading-relaxed">Rangoli Chowkdi, Velanja, Surat, Gujarat</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[var(--color-secondary)]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                    <a href="tel:+919265838104" className="text-gray-600 hover:text-[var(--color-primary)] font-medium transition-colors">
                      +91 92658 38104
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Business Hours</h4>
                    <p className="text-gray-600">24/7 Support Available</p>
                    <p className="text-sm text-gray-500 mt-1">We're always open for bookings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="bg-white rounded-3xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 h-[300px] overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5422896593537!2d72.88091871536766!3d21.246738985880795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f46487e4115%3A0xc665e712a76f2503!2sRangoli%20Chowkdi%2C%20Velanja%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1684305886470!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '1.5rem' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form (Right/Bottom Side) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-3xl p-8 sm:p-12 shadow-[0_20px_60px_rgba(7,27,77,0.08)] border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                <Mail className="text-[var(--color-primary)]" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Send a Message</h2>
                <p className="text-gray-500 mt-1">We'll get back to you immediately</p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Your Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all outline-none bg-gray-50 hover:bg-white text-gray-800"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Mobile Number</label>
                  <input
                    type="tel"
                    {...register("mobile", { 
                      required: "Mobile required",
                      pattern: { value: /^[0-9]{10}$/, message: "Valid 10 digits required" }
                    })}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all outline-none bg-gray-50 hover:bg-white text-gray-800"
                    placeholder="9876543210"
                  />
                  {errors.mobile && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.mobile.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Subject</label>
                <select
                  {...register("subject")}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all outline-none bg-gray-50 hover:bg-white text-gray-800 appearance-none cursor-pointer"
                >
                  <option>General Inquiry</option>
                  <option>Wedding/Event Transportation</option>
                  <option>Corporate Tour</option>
                  <option>Feedback/Complaint</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Message</label>
                <textarea
                  {...register("message", { required: "Please enter your message" })}
                  rows={5}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all outline-none bg-gray-50 hover:bg-white text-gray-800 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={12}/>{errors.message.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[var(--color-primary)] hover:bg-[#051336] text-white font-bold py-4.5 px-8 rounded-xl flex items-center justify-center gap-3 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 text-lg"
                >
                  <Send size={20} className="text-[var(--color-secondary)]" />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
