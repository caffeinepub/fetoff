import { Reveal } from '@/components/motion/Reveal';

const steps = [
  {
    number: '01',
    icon: '📋',
    title: 'Fill Your Profile',
    description: 'Enter age, weight, height, activity, preferences. System absorbs every detail.',
  },
  {
    number: '02',
    icon: '🧮',
    title: 'Get Your Report',
    description: 'Instant BMI, BMR, TDEE calculation with zero guesswork.',
  },
  {
    number: '03',
    icon: '🎯',
    title: 'Choose Your Plan',
    description: 'System recommends the perfect fat-loss plan based on your metabolic profile.',
  },
  {
    number: '04',
    icon: '📦',
    title: 'Receive & Transform',
    description: 'Chef-curated meals arrive fresh. Track weekly. Results guaranteed.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-cream mb-4">
              How <span className="text-antique-gold italic">FetOff</span> Works
            </h2>
            <p className="text-cream/70 text-lg max-w-2xl mx-auto">
              A seamless process designed to transform your body with scientific precision
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="relative group">
                <div className="step-card p-8 rounded-lg border border-antique-gold/10 bg-deep-black/50 hover:bg-deep-black/70 transition-all duration-300">
                  <div className="step-number">{step.number}</div>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-xl font-semibold text-cream mb-3">{step.title}</h3>
                  <p className="text-cream/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
