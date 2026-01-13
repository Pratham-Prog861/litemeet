import React from "react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/landing/Hero";
import { TrustedBrands } from "../components/landing/TrustedBrands";
import { generateUUID, cn } from "../lib/utils";
import { Features } from "../components/landing/Features";
import { Testimonials } from "../components/landing/Testimonials";
import { FAQ } from "../components/landing/FAQ";
import { CTA } from "../components/landing/CTA";
import { Footer } from "../components/landing/Footer";

export const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <TrustedBrands />
        <Features />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
};
