# Meeticulous — Complete Redesign Concept

An independent, production-quality React + TypeScript + Vite redesign of **Meeticulous** (`meeticulous.com`), built around India-first appointment scheduling, upfront Razorpay UPI checkout, two-way Google Calendar sync, and automated WhatsApp & email reminders.

> **Disclosure:** This is an independent redesign demonstration. Simulated checkout flows, sample analytics charts, and demonstration editorial copy do not execute real financial transactions, create live bookings, or imply endorsement by third-party brands.

## Architecture & Tech Stack

- **Framework:** React 18, TypeScript, Vite 5, React Router v7
- **Styling & Design System:** Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans, Instrument Serif, Bricolage Grotesque, Inter (`tabular-nums`)
- **3D & Motion:** Three.js (`HeroWebGLBackdrop`, lazy-loaded), CSS 3D perspective transforms, Framer Motion (`MotionConfig reducedMotion="user"`)
- **Data Visualization:** Recharts (`AnalyticsScene`, `NoShowCalculatorPage`, `EarningsCalculatorPage`)
- **Icons & Brand Assets:** Lucide React + local official Meeticulous SVGs, verified host badge PNGs, and custom editorial photography in `public/images/`
- **Testing:** Vitest + React Testing Library + JSDOM

## Implemented Routes

- `/` — Homepage with 3D Appointment Ecosystem hero, interactive product tabs, industry showcase, 6-step How It Works, badges & calculators preview, and Wall of Love highlights
- `/features` & `/features/:slug` — Features overview + all 10 individual interactive product scenes (`online-scheduling`, `payments`, `analytics`, `notifications`, `booking-pages`, `google-calendar`, `availability`, `digital-products`, `client-management`, `reviews`)
- `/solutions` & `/for/:slug` — Industries directory & dedicated landing pages for Dentists, Business Consultants, Coaches, Doctors, CAs, Architects, Lawyers, Physiotherapists, Yoga Instructors, Freelancers, Coworking Spaces, and 20+ additional professions
- `/how-it-works` — Scroll-driven 6-step onboarding-to-payout experience
- `/pricing` — Verified Starter (`₹0`) vs Pro (`₹199/mo` or `₹1,199/yr`, Founding `₹899/yr`) comparison + interactive break-even estimator
- `/explore`, `/:username`, `/:username/:serviceSlug` — Verified Meeticulous expert marketplace, host profiles (`sndatarkar`, `aastha-nikhare`, `sakshikm`, `diksha-karpe`, `tithi`), and service details
- `/booking` & `/book/:username/:serviceSlug` — Interactive multi-step booking & simulated Razorpay UPI checkout flow
- `/badges` — Google Verified, LinkedIn Verified, and Reliable Host badge showcase
- `/resources`, `/tools`, `/tools/no-show-cost-calculator`, `/tools/gst-calculator`, `/earnings-calculator` — Live calculators with Recharts visualizations
- `/glossary` & `/glossary/:slug` — All 30 verified booking & payment glossary terms
- `/templates` — Editable placeholder library with 1-click clipboard copy
- `/blog` & `/blog/:slug` — Editorial guides with distinct photography
- `/wall-of-love`, `/stats`, `/careers`, `/careers/:slug`, `/help`, `/help/docs/:slug`, `/contact`, `/about`, `/become-a-host`, `/compare`, `/terms`, `/privacy`, `/refund`, `/components`
- Legacy hash links (e.g. `/#features`, `/#pricing`, `/#booking`) automatically redirect cleanly to their corresponding routes.

## Scripts

```bash
npm install
npm run typecheck
npm run test
npm run build
```
