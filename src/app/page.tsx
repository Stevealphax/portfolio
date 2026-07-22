"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MyAdvantage from "@/components/MyAdvantage";
import EducationExperience from "@/components/EducationExperience";
import MyProjects from "@/components/MyProjects";
import TestimonialQuote from "@/components/TestimonialQuote";
import InstagramGrid from "@/components/InstagramGrid";
import CircularCTA from "@/components/CircularCTA";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleOpenContact = () => setContactModalOpen(true);
  const handleCloseContact = () => setContactModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#18181b] selection:text-white">
      {/* Top Fixed Header Navigation */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Main Content Sections */}
      <main className="grow">
        <Hero onOpenContact={handleOpenContact} />
        <MyAdvantage />
        <EducationExperience />
        <MyProjects />
        <TestimonialQuote />
        <InstagramGrid />
        <CircularCTA onOpenContact={handleOpenContact} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Contact Drawer Modal */}
      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />
    </div>
  );
}
