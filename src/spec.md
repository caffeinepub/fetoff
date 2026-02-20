# Specification

## Summary
**Goal:** Convert the current marketing page into a clean, white/grey, 6-page routed FetOff site with an AI calculator, subscription flow (no payments), a paid/gated user dashboard with persistent tracking, and an Internet Identity–gated admin panel—while ensuring the UI contains no images and all copy is neutral English.

**Planned changes:**
- Replace single-page scroll navigation with a 6-route site: Home, AI Calculator, Subscription & Plans, User Dashboard/Profile, Our Kitchen & Quality, Support & Community; update navbar and CTAs to route-based navigation.
- Apply a consistent predominantly white UI with subtle grey detailing across all pages and components; remove any decorative textures/imagery so no images render anywhere.
- Ensure all user-facing text across the site (including dashboard/admin) is English-only, neutral, and professional.
- Implement the AI Calculator page (usable while logged out) to collect user inputs and display BMI/BMR/TDEE/ideal weight/macros/hydration plus a plan recommendation and a CTA to Plans; indicate saving requires login.
- Build the Subscription & Plans page with exactly three plans, a veg/non-veg toggle, and a checkout form for delivery place/address and breakfast/lunch/dinner timing preferences; persist as a pending order/subscription for logged-in users (no payment gateway).
- Enforce Internet Identity access rules: allow browsing/calculator while logged out; require login for persistence; restrict Dashboard/Profile access to logged-in users with an active subscription (otherwise show explanation and link to Plans).
- Create the paid User Dashboard/Profile with a 3-column layout (Stats / Today’s Nutrition / Progress) using the latest saved calculator baseline, including: Health Score Card (with non-medical metabolic age heuristic), trend-only weight forecast (no dates), macro bucket, and non-medical rule-based deficiency predictions.
- Add persisted daily tracking and interactions: daily macro breakdown (including fiber and clear sugar 0g indicators), hydration glass increment tracker, weight log with recent trend visualization, weekly waist/chest measurements, daily energy meter, supplement checklist (with at least one default), text-only meal details with quantities, meal swap request, and 1–5 star meal feedback.
- Add a persisted Education Corner daily tip (rotating list) and a “What I Saved” insights section computed from tracked data using neutral language.
- Add Pause/Resume subscription controls in the dashboard and persist subscription status changes for admin visibility.
- Create an Our Kitchen & Quality page that is text + icons only (no images/videos) and communicates hygiene/quality/certification proof points in neutral English.
- Create a Support & Community page with a WhatsApp outbound link CTA, an FAQ section, and text-only placeholders for recipes/blog content.
- Implement an Internet Identity–gated Admin Panel to view orders/subscriptions (including address and meal times), dispatch list by day, and customer subscription status/expiry.
- Add Motoko backend persistence in a single main actor for per-principal calculator baseline, subscriptions/orders, dashboard daily tracking, and admin-readable summaries.

**User-visible outcome:** Users can navigate a 6-page routed site with a white/grey UI and no images, use an AI calculator without logging in, choose a plan and submit delivery/timing preferences (saved when logged in), access a subscription-gated dashboard to track daily progress and insights, pause/resume their subscription, and admins can log in to review orders/dispatch needs and customer subscription status.
