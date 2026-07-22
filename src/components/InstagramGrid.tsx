"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/BrandIcons";

export default function InstagramGrid() {
  const images = [
    { src: "/profile_abajy.jpg", alt: "Abdelouafi Abajy Profile" },
    { src: "/project_ecommerce.png", alt: "Shopify Store Showcase" },
    { src: "/grid_tangier.png", alt: "Workspace Tangier Morocco" },
    { src: "/project_marketing.png", alt: "Digital Marketing Growth" },
    { src: "/project_design.png", alt: "Brand Design Suite" },
  ];

  return (
    <section className="py-16 bg-[#faf8f5] border-t border-[#e5e2d8]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hashtag Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <a
            href="https://Instagram.com/abajyofficiel"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-serif text-2xl sm:text-3xl text-[#18181b] hover:text-[#b45309] transition-colors group"
          >
            <InstagramIcon className="w-6 h-6 text-[#18181b] group-hover:scale-110 transition-transform" />
            <span>#abajyofficiel</span>
          </a>
          <p className="text-xs uppercase tracking-widest text-[#71717a] mt-1">
            Follow on Instagram for E-commerce Insights & Design Projects
          </p>
        </motion.div>

        {/* 5 Square Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {images.map((img, index) => (
            <motion.a
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              href="https://Instagram.com/abajyofficiel"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#eae7df] border border-[#e5e2d8] shadow-xs"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                className={`object-cover ${index === 0 ? "object-[50%_20%]" : "object-center"} group-hover:scale-110 transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <InstagramIcon className="w-7 h-7" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
