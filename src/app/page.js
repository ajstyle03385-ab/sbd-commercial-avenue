import HeroCanvas from "@/components/home/HeroCanvas";
import AboutSection from "@/components/home/AboutSection";
import PaymentPlanSection from "@/components/home/PaymentPlanSection";
import ProjectOfferingsSection from "@/components/home/ProjectOfferingsSection";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import FloorPlansSection from "@/components/home/FloorPlansSection";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <main id="top" className="bg-[#fbfaf7] min-h-screen text-[#1a1a1a]">
      {/* 1. 3D Drone Footage Scroll Experience */}
      <HeroCanvas />

      {/* 2. Pure Minimal About Us Section with 500px Logo */}
      <AboutSection />

      {/* 3. Two Distinct Asset Classes (Commercial Retail Shops & Executive Apartments) */}
      <ProjectOfferingsSection />

      {/* 4. Official Payment Plan & Interactive Investment Calculator */}
      <PaymentPlanSection />

      {/* 5. World-Class Project Amenities & Facilities (Placed right after units) */}
      <AmenitiesSection />

      {/* 6. Interactive Architectural Floor & Level Plans (B1 to Rooftop) */}
      <FloorPlansSection />

      {/* 7. Contact Us & DHA Multan Site Location Map */}
      <ContactSection />

      {/* 8. Signature Luxury Footer */}
      <Footer />
    </main>
  );
}
