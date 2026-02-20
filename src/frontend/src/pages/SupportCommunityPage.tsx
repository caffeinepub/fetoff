import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export default function SupportCommunityPage() {
  const faqs = [
    {
      question: 'How does meal delivery work?',
      answer: 'Meals are prepared fresh daily and delivered to your address at your specified times. You will receive notifications before each delivery.',
    },
    {
      question: 'Can I pause my subscription?',
      answer: 'Yes, you can pause your subscription anytime from your dashboard. Simply navigate to subscription settings and select pause.',
    },
    {
      question: 'What if I have food allergies?',
      answer: 'Please mention your allergies during signup or in your profile. Our team will ensure your meals are prepared accordingly.',
    },
    {
      question: 'Can I customize my meals?',
      answer: 'You can request meal swaps through your dashboard. Our team reviews requests and accommodates them based on availability.',
    },
    {
      question: 'How do I track my progress?',
      answer: 'Your dashboard provides comprehensive tracking including weight, measurements, macros, and hydration. Update your metrics regularly for best results.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Support & Community
          </h1>
          <p className="text-gray-600 text-lg">
            We're here to help you succeed
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <Card className="border-gray-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-serif">Get in Touch</CardTitle>
              <CardDescription>
                Have questions? Our support team is ready to help
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </Button>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Healthy Recipes & Tips</CardTitle>
              <CardDescription>
                Learn more about nutrition and healthy living
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Our blog features expert advice on nutrition, meal planning, and sustainable weight loss strategies. Check back regularly for new content.
              </p>
              <p className="text-sm text-gray-500">
                Content coming soon: Recipe guides, nutrition tips, success stories, and wellness advice.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
