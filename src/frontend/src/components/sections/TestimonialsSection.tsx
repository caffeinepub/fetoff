import { Reveal } from '@/components/motion/Reveal';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul M.',
    role: 'Software Engineer, Pune',
    initial: 'R',
    quote:
      'The energy boost was incredible. Within a week, my colleagues started noticing the change. The macro tracking made everything so simple and scientific.',
    result: 'Lost 4.2 kg in 2 weeks',
  },
  {
    name: 'Priya S.',
    role: 'CA, Mumbai',
    initial: 'P',
    quote:
      'As a bride-to-be, I needed results fast. FetOff delivered beyond expectations. The macro cards helped me understand exactly what I was eating.',
    result: 'Lost 8 kg in 6 weeks',
  },
  {
    name: 'Arjun K.',
    role: 'Marketing Director, Delhi',
    initial: 'A',
    quote:
      'Office lunches were always my weakness. FetOff made it effortless. Premium quality, perfect portions, and the results speak for themselves.',
    result: 'Lost 6 kg in 1 month',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-deep-black/30">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-cream mb-4">
              Stories That <span className="text-antique-gold italic">Speak</span>
            </h2>
            <p className="text-cream/70 text-lg">Real transformations from real people</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="testimonial-card relative p-8 rounded-lg border border-antique-gold/20 bg-deep-black/50">
                <div className="quote-mark">"</div>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-antique-gold text-antique-gold" />
                  ))}
                </div>

                <p className="text-cream/80 italic leading-relaxed mb-6">"{testimonial.quote}"</p>

                <div className="result-box border-l-4 border-antique-gold pl-4 py-2 mb-6 bg-antique-gold/5">
                  <p className="text-antique-gold font-semibold">📉 {testimonial.result}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-antique-gold/20 border border-antique-gold/40 flex items-center justify-center">
                    <span className="text-antique-gold font-semibold text-lg">
                      {testimonial.initial}
                    </span>
                  </div>
                  <div>
                    <p className="text-cream font-semibold">{testimonial.name}</p>
                    <p className="text-cream/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
