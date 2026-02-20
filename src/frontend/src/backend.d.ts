import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface HydrationEntry {
    glasses: bigint;
    date: Time;
    target: bigint;
}
export interface UserProfile {
    bmi: number;
    bmr: number;
    tdee: number;
    metabolicAge: bigint;
}
export interface SubscriptionOrder {
    status: SubscriptionStatus;
    vegPref: boolean;
    endDate: Time;
    plan: SubscriptionPlan;
    deliveryPrefs: DeliveryPreferences;
    startDate: Time;
}
export type Time = bigint;
export interface HealthScoreCard {
    bmi: number;
    bmr: number;
    sugarAvoided: number;
    tdee: number;
    caloriesSaved: number;
    fatEquivalent: number;
    metabolicAge: bigint;
    hydrationTarget: bigint;
}
export interface MealEntry {
    description: string;
    quantity: string;
    mealType: Variant_breakfast_lunch_dinner;
}
export interface DeliveryPreferences {
    address: string;
    mealTimes: {
        breakfast: bigint;
        lunch: bigint;
        dinner: bigint;
    };
}
export interface UserProgress {
    initialChest: number;
    currentWaist: number;
    weightChange: number;
    initialWaist: number;
    currentChest: number;
    chestChange: number;
    waistChange: number;
    initialWeight: number;
    currentWeight: number;
}
export interface MacroTargets {
    proteinTarget: number;
    caloriesTarget: number;
    sugarTarget: number;
    fiberTarget: number;
    fatsTarget: number;
    carbsTarget: number;
}
export interface PersonalizationData {
    mealSizeRange: [number, number];
    healthDeficiencies: Array<{
        score: number;
        deficiency: string;
    }>;
    macroBuckets: MacroTargets;
}
export interface MealRequest {
    status: Variant_Rejected_Fulfilled_Pending;
    request: string;
    fulfillmentDate?: Time;
    requestDate: Time;
    mealType: string;
}
export interface MealFeedback {
    feedbackDate: Time;
    rating: bigint;
    mealType: string;
}
export interface SupplementReminder {
    name: string;
    time: Time;
    reminderDate: Time;
}
export enum SubscriptionPlan {
    MonthlyTransformation = "MonthlyTransformation",
    WeeklyTrial = "WeeklyTrial",
    Days15Start = "Days15Start"
}
export enum SubscriptionStatus {
    Paused = "Paused",
    Active = "Active",
    Cancelled = "Cancelled",
    Expired = "Expired"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_Rejected_Fulfilled_Pending {
    Rejected = "Rejected",
    Fulfilled = "Fulfilled",
    Pending = "Pending"
}
export enum Variant_breakfast_lunch_dinner {
    breakfast = "breakfast",
    lunch = "lunch",
    dinner = "dinner"
}
export interface backendInterface {
    adminGetAllMealData(): Promise<{
        meals: Array<[string, Array<MealEntry>]>;
        supplements: Array<[string, Array<SupplementReminder>]>;
        feedback: Array<[string, Array<MealFeedback>]>;
        requests: Array<[string, Array<MealRequest>]>;
    }>;
    adminGetAllSubscriptions(): Promise<Array<[string, SubscriptionOrder]>>;
    adminGetUserMealEntries(user: Principal): Promise<Array<MealEntry>>;
    adminGetUserMealRequests(user: Principal): Promise<Array<MealRequest>>;
    adminGetUserSubscription(user: Principal): Promise<SubscriptionOrder | null>;
    adminUpdateMealRequestStatus(user: Principal, requestIndex: bigint, newStatus: Variant_Rejected_Fulfilled_Pending): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    calculateMacroTargets(_profile: UserProfile): Promise<MacroTargets>;
    createSubscription(plan: SubscriptionPlan, vegPref: boolean, deliveryPrefs: DeliveryPreferences): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDailyTip(): Promise<string>;
    getMyHealthScoreCard(): Promise<HealthScoreCard | null>;
    getMyHydrationData(date: Time): Promise<HydrationEntry | null>;
    getMyMealEntries(): Promise<Array<MealEntry>>;
    getMyMealFeedback(): Promise<Array<MealFeedback>>;
    getMyMealRequests(): Promise<Array<MealRequest>>;
    getMyPersonalizationData(): Promise<PersonalizationData | null>;
    getMySubscription(): Promise<SubscriptionOrder | null>;
    getMySupplementReminders(): Promise<Array<SupplementReminder>>;
    getMyUserProgress(): Promise<UserProgress | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    logMeal(meal: MealEntry): Promise<void>;
    logSupplements(supplements: Array<[string, boolean]>, meals: Array<string>): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveUserProfile(profile: UserProfile): Promise<void>;
    submitMealFeedback(mealType: string, rating: bigint): Promise<void>;
    submitMealRequest(mealType: string, request: string): Promise<void>;
    updateSubscriptionStatus(status: SubscriptionStatus): Promise<void>;
}
