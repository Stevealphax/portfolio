"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar, ChevronRight } from "lucide-react";

export default function EducationExperience() {
  const experiences = [
    {
      title: "Founder & E-commerce Manager",
      company: "Self-Employed / Independent Stores",
      period: "2020 – Present",
      location: "Tangier, Morocco",
      description:
        "Founded and manage multiple e-commerce stores across diverse product niches. Oversee end-to-end operations: product research, supplier negotiations, Shopify store optimization, customer service, and paid advertising campaigns.",
      achievements: [
        "Scaled multi-category e-commerce storefronts using data-driven product sourcing.",
        "Managed 1,000+ digital advertising campaigns across Meta (FB/IG) and TikTok Ads.",
        "Optimized landing pages and checkout flows to maximize conversion rates (CRO).",
      ],
    },
    {
      title: "Print-on-Demand Business Owner",
      company: "Amazon POD & E-com Marketplaces",
      period: "2020 – 2023",
      location: "Remote",
      description:
        "Designed original apparel and merchandise collections for international customers on Amazon and standalone storefronts. Managed branding, keyword SEO, and inventory listing.",
      achievements: [
        "Created hundreds of original graphic design assets tailored for trending niches.",
        "Optimized product listings for search traffic and customer conversion.",
      ],
    },
    {
      title: "Digital Marketing Specialist",
      company: "Consulting & Brand Growth",
      period: "2020 – 2022",
      location: "Tangier, Morocco",
      description:
        "Created and managed high-performing ad campaigns across Meta platforms and TikTok. Produced engaging video/graphic content to increase brand reach and revenue.",
      achievements: [
        "Built custom creative ad hooks resulting in higher click-through rates.",
        "Analyzed campaign KPIs daily to reallocate budgets toward top-performing ad sets.",
      ],
    },
    {
      title: "Freelance Graphic Designer",
      company: "Self-Employed",
      period: "2016 – 2020",
      location: "Tangier, Morocco",
      description:
        "Delivered custom visual design solutions for local and international clients. Crafted brand identities, logos, marketing banners, and print assets using Adobe Creative Cloud.",
      achievements: [
        "Produced 800+ visual assets using Adobe Photoshop and Illustrator.",
        "Built a strong portfolio of brand identity suites for businesses across sectors.",
      ],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Business Economics & Management",
      institution: "Cadi Ayyad University – Marrakech",
      period: "2021 – 2022",
      details:
        "Specialized coursework in business strategy, financial management, market economics, operational logistics, and quantitative analytics.",
    },
    {
      degree: "DEUG in Business Economics & Management",
      institution: "Cadi Ayyad University – Marrakech",
      period: "2020 – 2021",
      details:
        "Foundational studies in macroeconomics, microeconomics, accounting principles, business law, and statistical methods.",
    },
    {
      degree: "High School Diploma (Baccalaureate)",
      institution: "Al Amal High School",
      period: "2017 – 2018",
      details: "Focus area: Life & Earth Sciences.",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-[#faf8f5] border-t border-[#e5e2d8]">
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
            Education & Experience
          </h2>
          <p className="text-xs uppercase tracking-widest text-[#71717a]">
            Career Path & Academic Credentials
          </p>
        </motion.div>

        {/* 2-Column Grid: Experience Left (7 cols), Education Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Professional Experience Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 mb-6 border-b border-[#e5e2d8] pb-3">
              <Briefcase className="w-4 h-4 text-[#18181b]" />
              <h3 className="font-serif text-xl text-[#18181b] font-medium">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="group relative bg-white border border-[#e5e2d8] rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:border-[#18181b]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-base font-semibold text-[#18181b] group-hover:text-[#b45309] transition-colors">
                        {exp.title}
                      </h4>
                      <p className="text-xs font-medium text-[#71717a]">
                        {exp.company} • {exp.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-[#faf8f5] text-[#52525b] border border-[#e5e2d8]">
                      <Calendar className="w-3 h-3 text-[#a1a1aa]" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#3f3f46] leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-[#f4f2ec]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-[#52525b]">
                        <ChevronRight className="w-3 h-3 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Academic Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-2 mb-6 border-b border-[#e5e2d8] pb-3">
              <GraduationCap className="w-4 h-4 text-[#18181b]" />
              <h3 className="font-serif text-xl text-[#18181b] font-medium">
                Academic Qualifications
              </h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="bg-white border border-[#e5e2d8] rounded-xl p-6 transition-all duration-300 hover:border-[#18181b] hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#f4f2ec] text-[#18181b]">
                      {edu.period}
                    </span>
                    <Award className="w-4 h-4 text-[#b45309]" />
                  </div>
                  <h4 className="text-sm font-semibold text-[#18181b] mb-1">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-medium text-[#71717a] mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[#52525b] leading-relaxed">
                    {edu.details}
                  </p>
                </motion.div>
              ))}

              {/* Core Languages Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-[#18181b] text-white rounded-xl p-6 space-y-3 shadow-md"
              >
                <h4 className="font-serif text-lg font-normal tracking-wide flex items-center justify-between">
                  <span>Languages & Communication</span>
                  <span className="w-2 h-2 rounded-full bg-[#b45309] animate-pulse" />
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                    <span className="text-zinc-300">Arabic</span>
                    <span className="font-semibold text-amber-400">Native</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                    <span className="text-zinc-300">English</span>
                    <span className="font-semibold text-emerald-400">Fluent</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-300">French</span>
                    <span className="font-semibold text-sky-400">Intermediate</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
