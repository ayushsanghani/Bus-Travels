"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  
  const isHomePage = pathname === "/";
  const isSolid = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Book Ticket", href: "/book-ticket" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isSolid ? 'bg-white shadow-md border-b border-gray-100 py-0' : 'bg-transparent py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center relative">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className={`flex items-center gap-3 ${isSolid ? 'text-[var(--color-primary)]' : 'text-white'}`}>
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-[var(--color-secondary)] shadow-[0_0_15px_rgba(212,175,55,0.4)] bg-[var(--color-primary)]">
                <Image src="/ram-logo.png" alt="Lord Shree Ram Logo" fill className="object-cover p-1" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="uppercase tracking-[0.15em] leading-none text-xl md:text-2xl font-black">
                  <span className="text-[var(--color-secondary)] text-2xl md:text-3xl">R</span>amkrupa
                </span>
                <span className={`text-[0.6rem] md:text-xs tracking-[0.3em] font-medium uppercase mt-1 ${isSolid ? 'text-gray-500' : 'text-gray-300'}`}>
                  Travels
                </span>
              </div>
            </Link>
          </div>
          
          {/* Centered Links */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-[var(--color-secondary)] ${isSolid ? 'text-gray-700' : 'text-white/90 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right side button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/book-ticket"
              className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white px-6 py-2.5 rounded-full font-medium transition-transform active:scale-95 shadow-md flex items-center gap-2"
            >
              Book Ticket
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 ${isSolid ? 'text-gray-900' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white absolute top-full left-0 w-full flex flex-col items-center py-6 space-y-4 shadow-xl border-t border-gray-100"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-800 hover:text-[var(--color-primary)] text-lg font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/book-ticket"
            onClick={() => setIsOpen(false)}
            className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full font-medium mt-4 flex items-center gap-2"
          >
            Book Ticket
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
