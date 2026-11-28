import { AccentProvider } from "@/context/AccentContext";
import { StoryThread } from "@/components/StoryThread";
import { StageCursorFollower, PluckableString } from "@/components/InteractivePrimitives";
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
      <div className="paper-noise paper-grain min-h-screen flex flex-col">
        {/* Contextual Studio Cursor Pill on Desktop */}
        <StageCursorFollower />

        {/* Continuous Scroll-Driven Metallic SVG Story Thread */}
        <StoryThread />

        {/* Editorial Sticky Navigation */}
        <Navbar />

        <main className="flex-1">
          {/* Section 1: The Opening Cue */}
          <HeroSection />

          {/* Section 2: The Heart ("My Emcee Story" / എൻ്റെ Emcee കഥ) */}
          <StorySection />

          {/* Section 3: Celebrations & Run-of-Show (Sticky Curtain-Wipe Stage) */}
          <CelebrationsSection />

          {/* Interactive Pluckable Acoustic Thread Bridge */}
          <div className="mx-auto max-w-6xl px-5 sm:px-8 -my-6">
            <PluckableString />
          </div>

          {/* Section 4: Moments in Motion (Interactive Expanding Reel Deck) */}
          <ShowcaseSection />

          {/* Section 5: Client Notes (Auto-Advancing Editorial Reader) */}
          <TestimonialsSection />

          {/* Section 6: Save the Date (Live Typeset Invitation Studio) */}
          <BookingSection />
        </main>

        {/* Invitation Colophon Footer */}
        <Footer />
      </div>
    </AccentProvider>
  );
}
