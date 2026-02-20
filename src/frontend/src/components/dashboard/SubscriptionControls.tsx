import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUpdateSubscriptionStatus } from '@/hooks/useQueries';
import { toast } from 'sonner';
import type { SubscriptionOrder, SubscriptionStatus } from '@/backend';

interface SubscriptionControlsProps {
  subscription: SubscriptionOrder;
}

export function SubscriptionControls({ subscription }: SubscriptionControlsProps) {
  const updateStatus = useUpdateSubscriptionStatus();

  const handlePause = async () => {
    try {
      await updateStatus.mutateAsync('Paused' as SubscriptionStatus);
      toast.success('Subscription paused');
    } catch (error: any) {
      toast.error(error.message || 'Failed to pause subscription');
    }
  };

  const handleResume = async () => {
    try {
      await updateStatus.mutateAsync('Active' as SubscriptionStatus);
      toast.success('Subscription resumed');
    } catch (error: any) {
      toast.error(error.message || 'Failed to resume subscription');
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Badge variant={subscription.status === 'Active' ? 'default' : 'secondary'}>
        {subscription.status}
      </Badge>
      {subscription.status === 'Active' ? (
        <Button
          size="sm"
          variant="outline"
          onClick={handlePause}
          disabled={updateStatus.isPending}
        >
          Pause
        </Button>
      ) : (
        <Button
          size="sm"
          onClick={handleResume}
          disabled={updateStatus.isPending}
        >
          Resume
        </Button>
      )}
    </div>
  );
}
