"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CircularCTAProps {
  onOpenContact: () => void;
}

export default function CircularCTA({ onOpenContact }: CircularCTAProps) {
  return (
    <section id="contact" className="py-24 bg-[#faf8f5] border-t border-[#e5e2d8] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs uppercase tracking-widest text-[#71717a] mb-8"
        >
          Available For New E-commerce Projects & Growth Consulting
        </motion.p>

        {/* Big Concentric Circular CTA Button */}
        <div className="flex justify-center items-center">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenContact}
            className="group relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full border border-[#d6d1c4] flex flex-col items-center justify-center p-8 bg-[#ffffff] shadow-lg hover:shadow-2xl hover:border-[#b45309] transition-all duration-500 cursor-pointer"
          >
            {/* Outer concentric halo animation */}
            <div className="absolute -inset-4 rounded-full border border-dashed border-[#c7c2b4] animate-[spin_60s_linear_infinite] pointer-events-none group-hover:border-[#b45309]/50 transition-colors" />
            <div className="absolute -inset-8 rounded-full border border-black/5 pointer-events-none group-hover:border-[#b45309]/20 transition-colors" />

            <span className="text-xs font-mono uppercase tracking-widest text-[#71717a] mb-2">
              Ready to collaborate?
            </span>

            <span className="font-serif text-3xl sm:text-4xl text-[#18181b] font-normal leading-tight group-hover:text-[#b45309] transition-colors">
              Call <br /> Abdelouafi
            </span>

            <div className="mt-4 w-10 h-10 rounded-full bg-[#18181b] text-white flex items-center justify-center group-hover:bg-[#b45309] group-hover:scale-110 transition-all duration-300">
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
