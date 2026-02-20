import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';

export function TrialCtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 trial-glow" />
      
      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-cream mb-4">
              Try Before You <span className="text-antique-gold italic">Commit</span>
            </h2>
            <p className="text-cream/70 text-lg">
              Not sure? Experience 3 days of FetOff.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="max-w-lg mx-auto">
            <div className="trial-card p-10 rounded-lg border-2 border-antique-gold bg-gradient-to-br from-deep-black/80 to-antique-gold/5 text-center space-y-6">
              <h3 className="text-2xl font-serif text-cream">3-Day Trial Box</h3>
              <div className="text-5xl font-bold text-antique-gold">₹499</div>
              <p className="text-cream/80 leading-relaxed">
                3 meals/day, macro cards, personalized welcome guide. Zero commitment.
              </p>
              <Button className="gold-filled-btn w-full text-lg py-6">
                Claim Your Trial Box →
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
