import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useIsCallerAdmin } from '@/hooks/useQueries';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const { identity, login, clear } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPath = routerState.location.pathname;

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Calculator', path: '/calculator' },
    { label: 'Plans', path: '/plans' },
    { label: 'Kitchen & Quality', path: '/kitchen-quality' },
    { label: 'Support', path: '/support' },
  ];

  const handleAuth = async () => {
    if (identity) {
      await clear();
      navigate({ to: '/' });
    } else {
      await login();
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate({ to: '/' })}
            className="text-2xl font-serif text-gray-900 font-semibold tracking-wide hover:text-gray-700 transition-colors"
          >
            FetOff
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate({ to: link.path })}
                className={`text-sm transition-colors ${
                  currentPath === link.path
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </button>
            ))}
            {identity && (
              <button
                onClick={() => navigate({ to: '/dashboard' })}
                className={`text-sm transition-colors ${
                  currentPath === '/dashboard'
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
            )}
            {isAdmin && (
              <button
                onClick={() => navigate({ to: '/admin' })}
                className={`text-sm transition-colors ${
                  currentPath === '/admin'
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Admin
              </button>
            )}
          </div>

          <div className="hidden md:block">
            <Button onClick={handleAuth} variant={identity ? 'outline' : 'default'}>
              {identity ? 'Logout' : 'Sign In'}
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  navigate({ to: link.path });
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm transition-colors ${
                  currentPath === link.path
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            {identity && (
              <button
                onClick={() => {
                  navigate({ to: '/dashboard' });
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm transition-colors ${
                  currentPath === '/dashboard'
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600'
                }`}
              >
                Dashboard
              </button>
            )}
            {isAdmin && (
              <button
                onClick={() => {
                  navigate({ to: '/admin' });
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm transition-colors ${
                  currentPath === '/admin'
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-600'
                }`}
              >
                Admin
              </button>
            )}
            <Button onClick={handleAuth} variant={identity ? 'outline' : 'default'} className="w-full">
              {identity ? 'Logout' : 'Sign In'}
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
