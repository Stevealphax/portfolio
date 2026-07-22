"use client";

import { motion, Variants } from "framer-motion";
import { ShoppingBag, Megaphone, Palette, TrendingUp, Layers, Search, CheckCircle2 } from "lucide-react";

export default function MyAdvantage() {
  const skills = [
    {
      name: "Shopify & E-com",
      percentage: "95%",
      category: "Platform",
      icon: ShoppingBag,
      description: "Full store setup, custom theme design, app integration & payment gateways.",
    },
    {
      name: "Meta Ads (FB/IG)",
      percentage: "92%",
      category: "Marketing",
      icon: Megaphone,
      description: "Ad creative strategy, high-conversion audience targeting & scaling spend.",
    },
    {
      name: "Graphic Design",
      percentage: "94%",
      category: "Design",
      icon: Palette,
      description: "Adobe Photoshop & Illustrator, logo creation, branding & packaging.",
    },
    {
      name: "TikTok Ads",
      percentage: "90%",
      category: "Marketing",
      icon: TrendingUp,
      description: "UGC video ad creation, viral ad copy, trends research & campaign scaling.",
    },
    {
      name: "Product Research",
      percentage: "88%",
      category: "Strategy",
      icon: Search,
      description: "Data-driven product discovery, market demand analysis & supplier sourcing.",
    },
    {
      name: "CRO & Analytics",
      percentage: "86%",
      category: "Optimization",
      icon: Layers,
      description: "A/B testing, funnel optimization, landing page design & retention.",
    },
  ];

  const secondarySkills = [
    "Dropshipping & Fulfillment",
    "Print-on-Demand (POD)",
    "Customer Support Ops",
    "Email Marketing & Klaviyo",
    "Google Ads (Search & Shopping)",
    "Filmora Video Editing",
    "Social Media Management",
    "Inventory & Order Workflow",
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const dialVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="advantage" className="py-20 bg-[#faf8f5] border-t border-[#e5e2d8]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-2"
        >
          <h2 className="font-serif text-3xl sm:text-4xl text-[#18181b] font-normal">
            My Advantage
          </h2>
          <p className="text-xs uppercase tracking-widest text-[#71717a]">
            Core Technical Mastery & Strategic Capabilities
          </p>
        </motion.div>

        {/* Circular Percentage Skill Dials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 mb-16"
        >
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={index}
                variants={dialVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group flex flex-col items-center text-center cursor-pointer"
              >
                {/* Outer Circular Badge Container */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#eae7df] border border-[#d6d1c4] flex flex-col items-center justify-center p-3 shadow-xs group-hover:border-[#b45309] group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                  <IconComponent className="w-5 h-5 text-[#52525b] mb-1 group-hover:text-[#b45309] group-hover:scale-110 transition-all" />
                  <span className="font-serif text-xl sm:text-2xl font-semibold text-[#18181b] tracking-tight group-hover:text-[#b45309] transition-colors">
                    {skill.percentage}
                  </span>
                  {/* Subtle inner circular border ring */}
                  <div className="absolute inset-1 rounded-full border border-black/5 pointer-events-none group-hover:border-[#b45309]/20 transition-colors" />
                </div>

                {/* Skill Name & Tag */}
                <h3 className="mt-3 text-xs font-semibold text-[#18181b] tracking-tight group-hover:text-[#b45309] transition-colors">
                  {skill.name}
                </h3>
                <span className="text-[10px] text-[#71717a] font-mono mt-0.5">
                  {skill.category}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Secondary Skill Pills Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#ffffff] border border-[#e5e2d8] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-[#d6d1c4] transition-colors"
        >
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#52525b] mb-4 text-center">
            Additional Expertise & Tools
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {secondarySkills.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.04, backgroundColor: "#ffffff", borderColor: "#b45309" }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#faf8f5] border border-[#e5e2d8] text-xs font-medium text-[#3f3f46] transition-all cursor-default"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a]" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
