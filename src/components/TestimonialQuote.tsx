"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialQuote() {
  return (
    <section className="py-20 bg-[#faf8f5] border-t border-[#e5e2d8]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-6 text-center space-y-8"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Quote className="w-10 h-10 text-[#d4cfc1] mx-auto" />
        </motion.div>

        {/* Big Serif Philosophy Quote */}
        <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#18181b] leading-snug tracking-tight">
          "Building a profitable e-commerce brand requires more than just launching a website — it demands data-driven product selection, compelling visual design, and high-converting advertising."
        </blockquote>

        {/* Author Avatar & Details */}
        <div className="pt-4 flex flex-col items-center space-y-2">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#18181b] shadow-xs cursor-pointer"
          >
            <Image
              src="/profile_abajy.jpg"
              alt="Abdelouafi Abajy"
              fill
              className="object-cover object-[50%_20%]"
            />
          </motion.div>
          <div>
            <h4 className="font-serif text-base font-medium text-[#18181b]">
              Abdelouafi Abajy
            </h4>
            <p className="text-xs uppercase tracking-widest text-[#71717a]">
              E-commerce Entrepreneur & Brand Builder
            </p>
          </div>

          {/* Decorative Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5 pt-2">
            <span className="w-2 h-2 rounded-full bg-[#b45309]"></span>
            <span className="w-2 h-2 rounded-full bg-[#d6d1c4]"></span>
            <span className="w-2 h-2 rounded-full bg-[#d6d1c4]"></span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
