"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, ArrowRight, Tag } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  filter: "ecommerce" | "marketing" | "design";
  image: string;
  summary: string;
  metrics: string;
  tags: string[];
  details: string[];
}

export default function MyProjects() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "1",
      title: "Custom Shopify Brand Storefront",
      category: "E-commerce & Web Development",
      filter: "ecommerce",
      image: "/project_ecommerce.png",
      summary:
        "Designed and launched a high-converting Shopify store for a premium lifestyle brand. Integrated custom theme sections, automated fulfillment, and checkout speed optimization.",
      metrics: "3.4% Conversion Rate • 25% Increase in AOV",
      tags: ["Shopify", "Liquid", "CRO", "Branding", "UI/UX"],
      details: [
        "Conducted end-to-end product research and supplier sourcing.",
        "Built custom responsive landing pages optimized for mobile shoppers.",
        "Integrated cross-sell/upsell apps and automated order notifications.",
        "Configured domain, SSL, payment gateway gateways (Stripe & PayPal).",
      ],
    },
    {
      id: "2",
      title: "High-ROAS Meta & TikTok Ad Campaign",
      category: "Digital Marketing & Paid Media",
      filter: "marketing",
      image: "/project_marketing.png",
      summary:
        "Engineered multi-channel paid ad strategy on Meta (FB/IG) and TikTok. Created high-performing video hooks, copy variations, and lookalike audience structures.",
      metrics: "4.2x Average ROAS • $150K+ Ad Revenue Generated",
      tags: ["Meta Ads", "TikTok Ads", "UGC Video", "Analytics", "Growth"],
      details: [
        "A/B tested over 40 creative variations (UGC video clips, carousel images, benefit overlays).",
        "Managed pixel setup, Conversion API tracking, and daily KPI performance reviews.",
        "Scaled top ad sets aggressively while maintaining strict target cost-per-acquisition (CPA).",
      ],
    },
    {
      id: "3",
      title: "Brand Identity & Visual Design Suite",
      category: "Graphic Design & Branding",
      filter: "design",
      image: "/project_design.png",
      summary:
        "Developed complete brand identity packages including vector logo design, custom typography palette, stationery, social media kits, and product packaging mockups.",
      tags: ["Adobe Illustrator", "Photoshop", "Logo Design", "Packaging"],
      metrics: "800+ Assets Created • International Client Suite",
      details: [
        "Designed timeless minimalist logo marks and cohesive brand guidelines.",
        "Crafted high-resolution print-ready packaging files and vector assets.",
        "Created digital ad templates and social media kit for multi-platform distribution.",
      ],
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  return (
    <section id="projects" className="py-20 bg-[#faf8f5] border-t border-[#e5e2d8]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-2"
        >
          <h2 className="font-serif text-3xl sm:text-4xl text-[#18181b] font-normal">
            My Latest Projects
          </h2>
          <p className="text-xs uppercase tracking-widest text-[#71717a]">
            Featured E-commerce Stores, Campaigns & Visual Designs
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          {[
            { key: "all", label: "All Projects" },
            { key: "ecommerce", label: "E-commerce & Shopify" },
            { key: "marketing", label: "Paid Ads & Growth" },
            { key: "design", label: "Branding & Design" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`relative text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-200 ${
                activeFilter === tab.key
                  ? "bg-[#18181b] text-white shadow-xs"
                  : "bg-[#eae7df] text-[#52525b] hover:text-[#18181b] hover:bg-[#dedad0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -6 }}
                className="group cursor-pointer bg-white border border-[#e5e2d8] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-[#18181b] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] bg-[#eae7df] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/90 backdrop-blur-xs text-[#18181b] px-3.5 py-1.5 rounded-full shadow-md">
                        <Eye className="w-3.5 h-3.5 text-[#b45309]" />
                        View Project
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#b45309]">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-lg font-normal text-[#18181b] group-hover:text-[#b45309] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#52525b] line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6 pt-2 border-t border-[#f4f2ec] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#71717a]">
                    {project.metrics}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#18181b] group-hover:translate-x-1 group-hover:text-[#b45309] transition-all" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#faf8f5] max-w-2xl w-full rounded-2xl border border-[#e5e2d8] overflow-hidden shadow-2xl space-y-0 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-[#e5e2d8] flex items-start justify-between bg-white">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#b45309]">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#18181b] font-normal">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-full text-[#71717a] hover:text-[#18181b] hover:bg-[#f4f2ec]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#eae7df] border border-[#e5e2d8]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#18181b]">
                    Overview & Results
                  </h4>
                  <p className="text-xs text-[#3f3f46] leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                {/* Key Achievements */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#18181b]">
                    Key Deliverables & Workflow
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedProject.details.map((item, i) => (
                      <li key={i} className="text-xs text-[#52525b] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#b45309] shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded bg-white border border-[#e5e2d8] text-[#3f3f46]"
                    >
                      <Tag className="w-3 h-3 text-[#b45309]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-white border-t border-[#e5e2d8] flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-semibold uppercase tracking-wider bg-[#18181b] text-white px-5 py-2 rounded-full hover:bg-[#b45309] transition-colors"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
