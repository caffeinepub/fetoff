import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Debug "mo:core/Debug";
import Migration "migration";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Float "mo:core/Float";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type MacroTargets = {
    caloriesTarget : Float;
    proteinTarget : Float;
    carbsTarget : Float;
    fatsTarget : Float;
    fiberTarget : Float;
    sugarTarget : Float;
  };

  let constantMacroTargets : MacroTargets = {
    caloriesTarget = 2000.0;
    proteinTarget = 150.0;
    carbsTarget = 225.0;
    fatsTarget = 70.0;
    fiberTarget = 30.0;
    sugarTarget = 50.0;
  };

  public type SubscriptionPlan = {
    #WeeklyTrial;
    #Days15Start;
    #MonthlyTransformation;
  };

  public type SubscriptionStatus = {
    #Active;
    #Paused;
    #Cancelled;
    #Expired;
  };

  public type DeliveryPreferences = {
    address : Text;
    mealTimes : {
      breakfast : Nat;
      lunch : Nat;
      dinner : Nat;
    };
  };

  public type SubscriptionOrder = {
    plan : SubscriptionPlan;
    vegPref : Bool;
    deliveryPrefs : DeliveryPreferences;
    status : SubscriptionStatus;
    startDate : Time.Time;
    endDate : Time.Time;
  };

  public type UserProfile = {
    bmi : Float;
    bmr : Float;
    tdee : Float;
    metabolicAge : Nat;
  };

  public type DailyTracking = {
    date : Time.Time;
    caloriesConsumed : Float;
    protein : Float;
    carbs : Float;
    fats : Float;
    fiber : Float;
    sugar : Float;
    hydration : Nat;
    weight : Float;
    waist : Float;
    chest : Float;
    energyLevel : {
      #High;
      #Medium;
      #Low;
    };
    supplements : [(Text, Bool)];
    meals : [Text];
    mealRequests : [(Text, {
      #Pending;
      #Fulfilled;
      #Rejected;
    })];
    mealFeedback : [
      {
        meal : Text;
        rating : Nat;
      }
    ];
    dailyTip : Text;
  };

  public type DailyTip = {
    date : Time.Time;
    tip : Text;
  };

  public type HydrationEntry = {
    date : Time.Time;
    glasses : Nat;
    target : Nat;
  };

  public type MealEntry = {
    mealType : {
      #breakfast;
      #lunch;
      #dinner;
    };
    description : Text;
    quantity : Text;
  };

  public type MealRequest = {
    mealType : Text;
    request : Text;
    status : {
      #Pending;
      #Fulfilled;
      #Rejected;
    };
    requestDate : Time.Time;
    fulfillmentDate : ?Time.Time;
  };

  public type MealFeedback = {
    mealType : Text;
    rating : Nat;
    feedbackDate : Time.Time;
  };

  public type EnergyLevel = {
    #High;
    #Medium;
    #Low;
  };

  public type SupplementReminder = {
    name : Text;
    time : Time.Time;
    reminderDate : Time.Time;
  };

  public type UserProgress = {
    initialWeight : Float;
    currentWeight : Float;
    weightChange : Float;
    initialWaist : Float;
    currentWaist : Float;
    waistChange : Float;
    initialChest : Float;
    currentChest : Float;
    chestChange : Float;
  };

  public type HealthScoreCard = {
    bmi : Float;
    bmr : Float;
    tdee : Float;
    metabolicAge : Nat;
    hydrationTarget : Nat;
    caloriesSaved : Float;
    fatEquivalent : Float;
    sugarAvoided : Float;
  };

  public type PersonalizationData = {
    macroBuckets : MacroTargets;
    mealSizeRange : (Float, Float);
    healthDeficiencies : [
      {
        deficiency : Text;
        score : Float;
      }
    ];
  };

  var dailyTips = [
    "Stay hydrated! Aim for 8+ glasses of water daily.",
    "Balance your plate: Include protein, carbs, and healthy fats.",
    "Morning sunlight helps regulate your body clock.",
    "Aim for consistency: Small habits matter.",
  ];

  let userProfiles = Map.empty<Principal, UserProfile>();
  let subscriptions = Map.empty<Principal, SubscriptionOrder>();
  let dailyTrackings = Map.empty<Principal, List.List<(Time.Time, DailyTracking)>>();
  let hydrationEntries = Map.empty<Principal, List.List<HydrationEntry>>();
  let mealEntries = Map.empty<Principal, List.List<MealEntry>>();
  let mealRequests = Map.empty<Principal, List.List<MealRequest>>();
  let mealFeedbacks = Map.empty<Principal, List.List<MealFeedback>>();
  let supplementReminders = Map.empty<Principal, List.List<SupplementReminder>>();

  func compareMealRequests(a : MealRequest, b : MealRequest) : Order.Order {
    Text.compare(a.request, b.request);
  };

  // Calculator function - accessible to everyone (including guests)
  public query func calculateMacroTargets(_profile : UserProfile) : async MacroTargets {
    constantMacroTargets;
  };

  // Required profile functions per instructions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Legacy function for backward compatibility
  public shared ({ caller }) func saveUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Subscription management - users can only manage their own subscriptions
  public shared ({ caller }) func createSubscription(plan : SubscriptionPlan, vegPref : Bool, deliveryPrefs : DeliveryPreferences) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create subscriptions");
    };
    let subscription : SubscriptionOrder = {
      plan;
      vegPref;
      deliveryPrefs;
      status = #Active;
      startDate = Time.now();
      endDate = Time.now() + 30 * 24 * 60 * 60 * 1_000_000_000;
    };
    subscriptions.add(caller, subscription);
  };

  public shared ({ caller }) func updateSubscriptionStatus(status : SubscriptionStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update subscriptions");
    };
    switch (subscriptions.get(caller)) {
      case (null) { Runtime.trap("No subscription found for this user") };
      case (?existingSubscription) {
        let updatedSubscription = { existingSubscription with status };
        subscriptions.add(caller, updatedSubscription);
      };
    };
  };

  public query ({ caller }) func getMySubscription() : async ?SubscriptionOrder {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view subscriptions");
    };
    subscriptions.get(caller);
  };

  // Meal logging - users can only log their own meals
  public shared ({ caller }) func logMeal(meal : MealEntry) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log meals");
    };
    let userMealEntries = switch (mealEntries.get(caller)) {
      case (null) { List.empty<MealEntry>() };
      case (?existingEntries) { existingEntries };
    };
    userMealEntries.add(meal);
    mealEntries.add(caller, userMealEntries);
  };

  public query ({ caller }) func getMyMealEntries() : async [MealEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view meal entries");
    };
    switch (mealEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };

  // Meal requests - users can only manage their own requests
  public shared ({ caller }) func submitMealRequest(mealType : Text, request : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit meal requests");
    };
    let mealRequest : MealRequest = {
      mealType;
      request;
      status = #Pending;
      requestDate = Time.now();
      fulfillmentDate = null;
    };
    let userMealRequests = switch (mealRequests.get(caller)) {
      case (null) { List.empty<MealRequest>() };
      case (?existingRequests) { existingRequests };
    };
    userMealRequests.add(mealRequest);
    mealRequests.add(caller, userMealRequests);
  };

  public query ({ caller }) func getMyMealRequests() : async [MealRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view meal requests");
    };
    switch (mealRequests.get(caller)) {
      case (null) { [] };
      case (?requests) {
        requests.toArray().sort(compareMealRequests);
      };
    };
  };

  // Meal feedback - users can only submit their own feedback
  public shared ({ caller }) func submitMealFeedback(mealType : Text, rating : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit feedback");
    };
    let feedback : MealFeedback = {
      mealType;
      rating;
      feedbackDate = Time.now();
    };
    let userFeedback = switch (mealFeedbacks.get(caller)) {
      case (null) { List.empty<MealFeedback>() };
      case (?existingFeedback) { existingFeedback };
    };
    userFeedback.add(feedback);
    mealFeedbacks.add(caller, userFeedback);
  };

  public query ({ caller }) func getMyMealFeedback() : async [MealFeedback] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view feedback");
    };
    switch (mealFeedbacks.get(caller)) {
      case (null) { [] };
      case (?feedback) { feedback.toArray() };
    };
  };

  // Daily tip - users can only get their own tip
  public query ({ caller }) func getDailyTip() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view daily tips");
    };
    let userTip = dailyTips[(Int.abs(Time.now() / 86_400_000_000_000)).toNat() % dailyTips.size()];
    userTip;
  };

  // Supplement logging - users can only log their own supplements
  public shared ({ caller }) func logSupplements(supplements : [(Text, Bool)], meals : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log supplements");
    };
    let tracking : DailyTracking = {
      date = Time.now();
      caloriesConsumed = 0.0;
      protein = 0.0;
      carbs = 0.0;
      fats = 0.0;
      fiber = 0.0;
      sugar = 0.0;
      hydration = 0;
      weight = 0.0;
      waist = 0.0;
      chest = 0.0;
      energyLevel = #Medium;
      supplements;
      meals;
      mealRequests = [];
      mealFeedback = [];
      dailyTip = "";
    };
    let userTracking = switch (dailyTrackings.get(caller)) {
      case (null) { List.empty<(Time.Time, DailyTracking)>() };
      case (?existingTracking) { existingTracking };
    };
    userTracking.add((Time.now(), tracking));
    dailyTrackings.add(caller, userTracking);
  };

  public query ({ caller }) func getMySupplementReminders() : async [SupplementReminder] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view supplement reminders");
    };
    switch (supplementReminders.get(caller)) {
      case (null) { [] };
      case (?reminders) { reminders.toArray() };
    };
  };

  // Hydration tracking - users can only access their own data
  public query ({ caller }) func getMyHydrationData(date : Time.Time) : async ?HydrationEntry {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view hydration data");
    };
    null;
  };

  // Progress tracking - users can only access their own progress
  public query ({ caller }) func getMyUserProgress() : async ?UserProgress {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress");
    };
    null;
  };

  // Health score - users can only access their own health score
  public query ({ caller }) func getMyHealthScoreCard() : async ?HealthScoreCard {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view health score");
    };
    null;
  };

  // Personalization - users can only access their own data
  public query ({ caller }) func getMyPersonalizationData() : async ?PersonalizationData {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view personalization data");
    };
    null;
  };

  // Admin functions - only accessible to admins
  public query ({ caller }) func adminGetAllSubscriptions() : async [(Text, SubscriptionOrder)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all subscriptions");
    };
    subscriptions.toArray().map(func((userId, sub)) { (userId.toText(), sub) });
  };

  public query ({ caller }) func adminGetUserSubscription(user : Principal) : async ?SubscriptionOrder {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view user subscriptions");
    };
    subscriptions.get(user);
  };

  public query ({ caller }) func adminGetAllMealData() : async {
    meals : [(Text, [MealEntry])];
    requests : [(Text, [MealRequest])];
    feedback : [(Text, [MealFeedback])];
    supplements : [(Text, [SupplementReminder])];
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all meal data");
    };

    let allMeals = mealEntries.toArray().map(func((userId, meals)) { (userId.toText(), meals.toArray()) });
    let allRequests = mealRequests.toArray().map(func((userId, requests)) { (userId.toText(), requests.toArray()) });
    let allFeedback = mealFeedbacks.toArray().map(func((userId, feedback)) { (userId.toText(), feedback.toArray()) });
    let allSupplements = supplementReminders.toArray().map(
      func((userId, reminders)) {
        (userId.toText(), reminders.toArray());
      }
    );

    {
      meals = allMeals;
      requests = allRequests;
      feedback = allFeedback;
      supplements = allSupplements;
    };
  };

  public query ({ caller }) func adminGetUserMealEntries(user : Principal) : async [MealEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view user meal entries");
    };
    switch (mealEntries.get(user)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };

  public query ({ caller }) func adminGetUserMealRequests(user : Principal) : async [MealRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view user meal requests");
    };
    switch (mealRequests.get(user)) {
      case (null) { [] };
      case (?requests) { requests.toArray().sort(compareMealRequests) };
    };
  };

  public shared ({ caller }) func adminUpdateMealRequestStatus(user : Principal, requestIndex : Nat, newStatus : { #Pending; #Fulfilled; #Rejected }) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update meal request status");
    };
    switch (mealRequests.get(user)) {
      case (null) { Runtime.trap("No meal requests found for user") };
      case (?requests) {
        let requestsArray = requests.toArray();
        if (requestIndex >= requestsArray.size()) {
          Runtime.trap("Invalid request index");
        };
        let oldRequest = requestsArray[requestIndex];
        let updatedRequest = {
          oldRequest with
          status = newStatus;
          fulfillmentDate = if (newStatus == #Fulfilled or newStatus == #Rejected) { ?Time.now() } else { null };
        };
        let newRequests = List.empty<MealRequest>();
        var i = 0;
        while (i < requestsArray.size()) {
          if (i == requestIndex) {
            newRequests.add(updatedRequest);
          } else {
            newRequests.add(requestsArray[i]);
          };
          i += 1;
        };
        mealRequests.add(user, newRequests);
      };
    };
  };
};
