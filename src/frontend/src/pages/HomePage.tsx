import { HeroSection } from '@/components/sections/HeroSection';
import { TrustBadgesSection } from '@/components/sections/TrustBadgesSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadgesSection />
      <HowItWorksSection />
      <TestimonialsSection />
    </>
  );
}
