import { useNavigate } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export function FooterSection() {
  const navigate = useNavigate();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Calculator', path: '/calculator' },
    { label: 'Plans', path: '/plans' },
    { label: 'Dashboard', path: '/dashboard' },
  ];

  const infoLinks = [
    { label: 'Kitchen & Quality', path: '/kitchen-quality' },
    { label: 'Support', path: '/support' },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif text-gray-900 font-semibold mb-4">FetOff</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Science-backed meal plans for sustainable weight loss and optimal health.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate({ to: link.path })}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Information</h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate({ to: link.path })}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: hello@fetoff.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>WhatsApp Support Available</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-600 text-sm flex items-center justify-center gap-2">
            © 2026. Built with <Heart className="h-4 w-4 text-red-500 fill-current" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
