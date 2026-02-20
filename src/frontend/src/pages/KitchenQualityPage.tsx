import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Shield, Leaf, Award } from 'lucide-react';

export default function KitchenQualityPage() {
  const qualityPoints = [
    {
      icon: Shield,
      title: 'FSSAI Certified',
      description: 'Our kitchen operates under strict FSSAI guidelines ensuring food safety and hygiene standards.',
    },
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'We source organic vegetables and premium quality proteins daily from verified suppliers.',
    },
    {
      icon: CheckCircle,
      title: 'Hygiene Standards',
      description: 'Regular sanitization, temperature-controlled storage, and quality checks at every step.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Every meal is prepared by trained chefs and undergoes strict quality control before packaging.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Our Kitchen & Quality
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Transparency and quality are at the heart of everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {qualityPoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <Card key={idx} className="border-gray-200">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <Icon className="h-6 w-6 text-gray-900" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-serif">{point.title}</CardTitle>
                      <CardDescription className="mt-2">{point.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <Card className="max-w-4xl mx-auto border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Our Commitment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              Every meal prepared in our kitchen follows a strict protocol to ensure you receive the highest quality nutrition. Our team is dedicated to maintaining excellence in every aspect of food preparation.
            </p>
            <p>
              We believe in complete transparency. Our kitchen is regularly audited, and we maintain detailed records of ingredient sourcing, preparation methods, and quality checks.
            </p>
            <p>
              Your health and satisfaction are our top priorities. We continuously invest in training, equipment, and processes to deliver meals that meet the highest standards.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
