import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useGetMySubscription, useGetCallerUserProfile } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const { data: subscription, isLoading: subLoading } = useGetMySubscription();
  const { data: profile, isLoading: profileLoading } = useGetCallerUserProfile();

  if (!identity) {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-6">
          <Alert className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Authentication Required</AlertTitle>
            <AlertDescription className="mt-2">
              Please sign in to access your dashboard.
            </AlertDescription>
            <Button onClick={login} className="mt-4 w-full">
              Sign In
            </Button>
          </Alert>
        </div>
      </section>
    );
  }

  if (subLoading || profileLoading) {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </section>
    );
  }

  if (!subscription || subscription.status !== 'Active') {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-6">
          <Alert className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Active Subscription Required</AlertTitle>
            <AlertDescription className="mt-2">
              You need an active subscription to access the dashboard.
            </AlertDescription>
            <Button onClick={() => navigate({ to: '/plans' })} className="mt-4 w-full">
              View Plans
            </Button>
          </Alert>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">
        <DashboardLayout profile={profile} subscription={subscription} />
      </div>
    </section>
  );
}
