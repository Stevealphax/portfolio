"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Mail, Menu, X, ArrowUpRight } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "@/components/BrandIcons";

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "advantage", "experience", "projects", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Advantage", href: "#advantage", id: "advantage" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#faf8f5]/90 backdrop-blur-md border-b border-[#e5e2d8] py-3.5 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      {/* Scroll Progress Bar at Top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#b45309] origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Navigation Links - Left */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-medium uppercase tracking-widest text-[#52525b]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`transition-colors relative py-1 hover:text-[#18181b] ${
                  isActive ? "text-[#18181b] font-semibold" : "text-[#71717a]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#b45309]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Center Logo Badge */}
        <a
          href="#home"
          className="group relative flex items-center justify-center w-10 h-10 border border-[#18181b] rounded-md font-serif text-lg font-bold tracking-tighter hover:bg-[#18181b] hover:text-[#faf8f5] transition-all duration-300"
        >
          <span>AA</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#b45309] group-hover:scale-150 transition-transform" />
        </a>

        {/* Social Icons & Contact CTA - Right */}
        <div className="hidden md:flex items-center space-x-5">
          <a
            href="https://linkedin.com/in/abdelouafi-abajy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#66666b] hover:text-[#18181b] hover:scale-110 transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href="https://Instagram.com/abajyofficiel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#66666b] hover:text-[#18181b] hover:scale-110 transition-all"
            aria-label="Instagram Profile"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:abdeloiafi@gmail.com"
            className="text-[#66666b] hover:text-[#18181b] hover:scale-110 transition-all"
            aria-label="Email Contact"
          >
            <Mail className="w-4 h-4" />
          </a>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenContact}
            className="ml-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest bg-[#18181b] text-white px-4 py-2 rounded-full hover:bg-[#b45309] transition-colors shadow-xs"
          >
            Let's Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#18181b] p-1 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-[#faf8f5] border-b border-[#e5e2d8] px-6 py-6 space-y-4 shadow-lg"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium uppercase tracking-wider text-[#18181b] hover:text-[#b45309] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 border-t border-[#e5e2d8] flex items-center justify-between">
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/in/abdelouafi-abajy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#18181b]"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="https://Instagram.com/abajyofficiel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#18181b]"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="mailto:abdeloiafi@gmail.com" className="text-[#18181b]">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="text-xs font-semibold uppercase tracking-wider bg-[#18181b] text-white px-4 py-2 rounded-full"
            >
              Hire Me
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
