import { Reveal } from '@/components/motion/Reveal';

const badges = [
  {
    icon: '🏆',
    title: 'FSSAI Certified',
    subtitle: 'Licensed Kitchen',
  },
  {
    icon: '🧬',
    title: 'Macro Tracked',
    subtitle: 'Every Single Meal',
  },
  {
    icon: '🌿',
    title: 'No Added Sugar',
    subtitle: '100% Clean',
  },
  {
    icon: '⚡',
    title: 'Same Day Delivery',
    subtitle: 'Fresh & Hot',
  },
];

export function TrustBadgesSection() {
  return (
    <section className="border-t border-b border-antique-gold/20 py-12">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {badges.map((badge, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="text-cream font-semibold tracking-wide">{badge.title}</h3>
                <p className="text-cream/60 text-sm">{badge.subtitle}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
