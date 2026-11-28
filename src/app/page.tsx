import { AccentProvider } from "@/context/AccentContext";
import { StoryThread, SectionThreadConnector } from "@/components/StoryThread";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { CelebrationsSection } from "@/components/CelebrationsSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <AccentProvider>
      <div className="min-h-screen flex flex-col">
        {/* Continuous Flowing Metallic SVG Story Thread (Visible on all laptops & desktops!) */}
        <StoryThread />

        {/* Floating Rounded Pill Navbar */}
        <Navbar />

        <main className="flex-1">
          {/* Section 1: The Opening Cue */}
          <HeroSection />

          {/* Section 2: The Heart ("My Emcee Story" / എൻ്റെ Emcee കഥ) */}
          <StorySection />

          <SectionThreadConnector />

          {/* Section 3: Celebrations & Services */}
          <CelebrationsSection />

          <SectionThreadConnector flip />

          {/* Section 4: Moments in Motion */}
          <ShowcaseSection />

          <SectionThreadConnector />

          {/* Section 5: Client Love & Stage Notes */}
          <TestimonialsSection />

          <SectionThreadConnector flip />

          {/* Section 6: Save the Date */}
          <BookingSection />
        </main>

        {/* Rounded Linen Colophon Footer */}
        <Footer />
      </div>
    </AccentProvider>
  );
}
