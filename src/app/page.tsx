import { AccentProvider } from "@/context/AccentContext";
import { StoryThread } from "@/components/StoryThread";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { CelebrationsSection } from "@/components/CelebrationsSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { SoundwaveDivider } from "@/components/SvgMotifs";

export default function HomePage() {
  return (
    <AccentProvider>
      <div className="paper-noise paper-grain min-h-screen flex flex-col">
        {/* Continuous Scroll-Driven Metallic SVG Story Thread */}
        <StoryThread />

        {/* Editorial Sticky Navigation */}
        <Navbar />

        <main className="flex-1">
          {/* Section 1: The Opening Cue (Hero) */}
          <HeroSection />

          {/* Section 2: The Heart ("My Emcee Story" / എൻ്റെ Emcee കഥ) */}
          <StorySection />

          {/* Section 3: Celebrations & Services (Category-Shifting Metallic Showcase) */}
          <CelebrationsSection />

          {/* Soundwave-to-Thread Transition */}
          <div className="mx-auto max-w-5xl px-6">
            <SoundwaveDivider />
          </div>

          {/* Section 4: Stage Showcase ("Moments in Motion") */}
          <ShowcaseSection />

          {/* Section 5: Client Love & Stage Notes */}
          <TestimonialsSection />

          {/* Section 6: Seamless Booking ("Save the Date" — Replacing Linktree) */}
          <BookingSection />
        </main>

        {/* Invitation Colophon Footer */}
        <Footer />
      </div>
    </AccentProvider>
  );
}
