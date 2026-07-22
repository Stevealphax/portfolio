"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { MapPin, ArrowDown, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenContact: () => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden relative">
      <div className="max-w-5xl mx-auto px-6">
        {/* Main Serif Headline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-16 md:mb-20 space-y-3"
        >
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#18181b] leading-[1.15]"
          >
            Abdelouafi Abajy
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="font-serif text-xl sm:text-2xl md:text-3xl text-[#52525b] italic font-light"
          >
            E-commerce Entrepreneur & Digital Marketer
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#71717a] pt-1"
          >
            <MapPin className="w-3.5 h-3.5 text-[#b45309]" />
            <span>Based in Tangier, Morocco</span>
          </motion.div>
        </motion.div>

        {/* 3-Column Middle Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-20">
          {/* Left Bio Column (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-3 space-y-8 text-left order-2 md:order-1"
          >
            <div className="space-y-1.5 border-l-2 border-[#e5e2d8] pl-4 hover:border-[#b45309] transition-colors">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa]">
                Background
              </span>
              <p className="text-xs leading-relaxed text-[#3f3f46]">
                Results-driven Business Economics graduate with over six years of experience building and scaling e-commerce brands, managing paid media, and designing visual identities.
              </p>
            </div>

            <div className="space-y-1.5 border-l-2 border-[#e5e2d8] pl-4 hover:border-[#b45309] transition-colors">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa]">
                Focus Areas
              </span>
              <p className="text-xs leading-relaxed text-[#3f3f46]">
                Shopify Store Operations, Data-driven Product Sourcing, High-ROAS Meta & TikTok Advertising, Conversion Rate Optimization.
              </p>
            </div>

            <div className="space-y-1.5 border-l-2 border-[#e5e2d8] pl-4 hover:border-[#b45309] transition-colors">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa]">
                Design Suite
              </span>
              <p className="text-xs leading-relaxed text-[#3f3f46]">
                Adobe Photoshop, Illustrator, Brand Identity Systems, Packaging Design & Print-on-Demand.
              </p>
            </div>
          </motion.div>

          {/* Center Image Halo Container (6 cols) */}
          <div className="md:col-span-6 flex justify-center order-1 md:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center"
            >
              {/* Outer decorative dashed halo rings */}
              <div className="halo-ring-1" />
              <div className="halo-ring-2" />
              <div className="halo-ring-3" />

              {/* Main Circular Profile Image Frame */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#ffffff] shadow-xl shadow-black/5 bg-[#eae7df] cursor-pointer"
                onClick={onOpenContact}
              >
                <Image
                  src="/profile_abajy.jpg"
                  alt="Abdelouafi Abajy Profile Picture"
                  fill
                  priority
                  sizes="(max-width: 768px) 256px, 288px"
                  className="object-cover object-[50%_20%]"
                />
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-2 bg-[#18181b] text-white text-[11px] font-medium px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5 tracking-wide animate-float"
              >
                <Sparkles className="w-3 h-3 text-[#f59e0b]" />
                <span>6+ Years Experience</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Key Metrics Column (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-3 space-y-7 text-right md:text-right order-3"
          >
            <div className="group cursor-default">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa] block group-hover:text-[#b45309] transition-colors">
                Stores Managed
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-normal text-[#18181b] group-hover:scale-105 inline-block transition-transform">
                25+
              </span>
            </div>

            <div className="group cursor-default">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa] block group-hover:text-[#b45309] transition-colors">
                Ad Campaigns Launched
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-normal text-[#18181b] group-hover:scale-105 inline-block transition-transform">
                1,000+
              </span>
            </div>

            <div className="group cursor-default">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa] block group-hover:text-[#b45309] transition-colors">
                Graphic Designs Created
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-normal text-[#18181b] group-hover:scale-105 inline-block transition-transform">
                800+
              </span>
            </div>

            <div className="group cursor-default">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa] block group-hover:text-[#b45309] transition-colors">
                Orders & Sales Optimized
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-normal text-[#18181b] group-hover:scale-105 inline-block transition-transform">
                15,000+
              </span>
            </div>
          </motion.div>
        </div>

        {/* Brand & Tool Logos Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-b border-[#e5e2d8] py-8 mt-12"
        >
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a1a1aa] text-center mb-6">
            Core Platforms & Tools Ecosystem
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            {/* Shopify */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#95bf47]"></span>
              Shopify
            </div>
            {/* Meta Ads */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0668e1]"></span>
              Meta Ads
            </div>
            {/* TikTok Ads */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#000000]"></span>
              TikTok Ads
            </div>
            {/* Google Ads */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ea4335]"></span>
              Google Ads
            </div>
            {/* Adobe Photoshop */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#31a8ff]"></span>
              Photoshop
            </div>
            {/* Adobe Illustrator */}
            <div className="flex items-center gap-2 font-semibold text-sm text-[#18181b] hover:scale-110 transition-transform cursor-default">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff9a00]"></span>
              Illustrator
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="flex justify-center pt-8">
          <a
            href="#advantage"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#a1a1aa] hover:text-[#18181b] transition-colors"
          >
            Scroll Down
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
