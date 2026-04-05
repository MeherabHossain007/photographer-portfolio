import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const corporateImages = [
  { src: "/images/corporate-1.png", alt: "Corporate meeting in modern office" },
  { src: "/images/corporate-2.png", alt: "Professional corporate headshot" },
  { src: "/images/corporate-3.png", alt: "Creative team collaboration" },
];

const weddingImages = [
  { src: "/images/wedding-1.png", alt: "Couple portrait at golden hour" },
  { src: "/images/wedding-2.png", alt: "Outdoor wedding ceremony" },
  { src: "/images/wedding-3.png", alt: "Bridal bouquet details" },
];

const documentaryImages = [
  { src: "/images/documentary-1.png", alt: "Craftsman in workshop" },
  { src: "/images/documentary-2.png", alt: "European street scene" },
  { src: "/images/documentary-3.png", alt: "Fishermen at dawn" },
];

const eventImages = [
  { src: "/images/event-1.png", alt: "Live concert performance" },
  { src: "/images/event-2.png", alt: "Corporate gala event" },
  { src: "/images/event-3.png", alt: "Sports event coverage" },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      <PortfolioSection
        id="corporate"
        icon="📸"
        label="Corporate Photography"
        title="Professional Vision"
        subtitle="Elevating brands through powerful visual narratives"
        description="Clean, polished imagery for corporate environments — from executive headshots and team portraits to workspace documentation and brand storytelling."
        images={corporateImages}
        layout="grid"
      />

      <PortfolioSection
        id="wedding"
        icon="💍"
        label="Wedding Photography"
        title="Love Stories"
        subtitle="Every love story deserves to be told beautifully"
        description="Fine art wedding photography that captures the romance, emotion, and intimate moments of your special day. Timeless imagery you'll treasure forever."
        images={weddingImages}
        layout="masonry"
        bgClass="bg-muted"
      />

      <PortfolioSection
        id="documentary"
        icon="🎬"
        label="Documentary Production"
        title="Raw Narratives"
        subtitle="Unscripted moments that reveal the human experience"
        description="Cinematic documentary photography that tells powerful stories. From cultural traditions to everyday heroes, capturing life as it unfolds."
        images={documentaryImages}
        layout="cinematic"
      />

      <PortfolioSection
        id="events"
        icon="🎉"
        label="Event Photography"
        title="Electric Moments"
        subtitle="The energy, the crowd, the unforgettable instants"
        description="Dynamic event coverage — concerts, galas, sports, and festivals. Capturing the pulse of live experiences with dramatic flair."
        images={eventImages}
        layout="dynamic"
        bgClass="bg-muted"
      />

      <FeaturedProjects />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}
