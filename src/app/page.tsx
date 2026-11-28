import { AccentProvider } from "@/context/AccentContext";
import { StoryThread } from "@/components/StoryThread";
import { PluckableString } from "@/components/InteractivePrimitives";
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
        {/* Lightweight 120fps GPU Story Thread */}
        <StoryThread />

        {/* Editorial Masthead */}
        <Navbar />

        <main className="flex-1">
          {/* Section 1: The Opening Cue */}
          <HeroSection />

          {/* Section 2: The Heart ("My Emcee Story" / എൻ്റെ Emcee കഥ) */}
          <StorySection />

          {/* Section 3: Celebrations & Stage Formats */}
          <CelebrationsSection />

          {/* Pluckable Acoustic Thread Bridge */}
          <div className="mx-auto max-w-6xl px-5 sm:px-8 -my-4">
            <PluckableString />
          </div>

          {/* Section 4: Moments in Motion */}
          <ShowcaseSection />

          {/* Section 5: Client Love & Stage Notes */}
          <TestimonialsSection />

          {/* Section 6: Save the Date (Interactive Booking Suite) */}
          <BookingSection />
        </main>

        {/* Colophon Footer */}
        <Footer />
      </div>
    </AccentProvider>
  );
}
