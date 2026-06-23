import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white pt-16 pb-8 border-t-[var(--color-secondary)] border-t-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-1 text-white">
              <span className="text-[var(--color-secondary)]">R</span>amkrupa Travels
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Safe, Comfortable & Reliable Travel Solutions for Tours, Events, Religious Trips and Group Transportation across Gujarat.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[var(--color-secondary)]">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Routes", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Home" ? "/" : link === "Contact" ? "/contact" : `/#${link.toLowerCase()}`}
                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="text-[var(--color-secondary)]">›</span> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[var(--color-secondary)]">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-[var(--color-secondary)] mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-300"><a href="tel:+919265838104" className="hover:text-white transition-colors">+91 92658 38104</a></p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-[var(--color-secondary)] mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-gray-300">
                    Rangoli Chowkdi,<br />
                    Velanja, Surat,<br />
                    Gujarat
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            Copyright © 2026 Ramkrupa Travels. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/book-ticket" className="text-sm text-[var(--color-secondary)] hover:text-white transition-colors">
              Book Ticket Online
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
