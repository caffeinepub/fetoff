import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type {
  UserProfile,
  SubscriptionPlan,
  DeliveryPreferences,
  SubscriptionStatus,
  MealEntry,
} from '@/backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useCreateSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      plan,
      vegPref,
      deliveryPrefs,
    }: {
      plan: SubscriptionPlan;
      vegPref: boolean;
      deliveryPrefs: DeliveryPreferences;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createSubscription(plan, vegPref, deliveryPrefs);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mySubscription'] });
    },
  });
}

export function useGetMySubscription() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['mySubscription'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getMySubscription();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useUpdateSubscriptionStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (status: SubscriptionStatus) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSubscriptionStatus(status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mySubscription'] });
    },
  });
}

export function useLogMeal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (meal: MealEntry) => {
      if (!actor) throw new Error('Actor not available');
      return actor.logMeal(meal);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myMealEntries'] });
    },
  });
}

export function useSubmitMealRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ mealType, request }: { mealType: string; request: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitMealRequest(mealType, request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myMealRequests'] });
    },
  });
}

export function useSubmitMealFeedback() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ mealType, rating }: { mealType: string; rating: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitMealFeedback(mealType, rating);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myMealFeedback'] });
    },
  });
}

export function useGetDailyTip() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['dailyTip'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getDailyTip();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAdminGetAllSubscriptions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['adminAllSubscriptions'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.adminGetAllSubscriptions();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAdminGetAllMealData() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['adminAllMealData'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.adminGetAllMealData();
    },
    enabled: !!actor && !actorFetching,
  });
}
