# LTA – Life Tracking Assistant
> **Design Your Days. Build Your Future.**

LTA is a next-generation personal life operating system and centralized tracking platform built strictly around the Google Stitch design system, honest zero-start principles, real date streak algorithms, and minimalist aesthetic.

---

## 💎 Design & Brand Identity
- **Visual Aesthetic:** Minimalist futuristic SaaS on clean `#FFFFFF` surfaces with subtle `#F8F8FC` card elevation and `#7655F5` electric-violet accents.
- **Typography:**
  - Headlines & Display: **Alata** (clean geometric sans with futuristic character)
  - Controls, Body & Navigation: **Instrument Sans** (crisp neo-grotesque workhorse)
  - Metrics, Timers & Progress: **Source Code Pro** (tabular-nums)
- **Zero-Start Honesty:**
  - Initial counters start strictly at `0` (or `0%`).
  - No fake sample logs or unearned streaks.
  - Progress updates automatically exclusively from real user inputs.
  - Streaks computed strictly from real calendar dates (`calculateStreakFromDates`).

---

## 🛠️ Technology Stack
- **Frontend Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + Custom Design System Tokens
- **Icons:** Lucide React + Material Symbols
- **Visualizations:** Recharts (Dynamic BarCharts, Gauge Rings, Donut Charts)
- **Database & Auth:** Supabase PostgreSQL Schema with Row Level Security (RLS) + Offline LocalStorage engine fallback

---

## 📦 Main Modules Built
1. **Dashboard:**
   - Welcome hero with real date display
   - Daily progress ring (0% start)
   - 5 Key Metric Cards (Tasks, Habits, Goals, Study, Fitness)
   - Weekly Activity Bar Chart (Mon–Sun)
   - Upcoming Reminders with inline Snooze (+15m, +1h) and Complete
   - Life Progress Overview by domain (Productivity, Wellness, Growth)
   - Recent Activities History timeline
2. **My Day:**
   - Calm, focused execution screen for today's tasks, daily habits, and scheduled alerts
3. **Calendar:**
   - Interactive monthly calendar matrix (Mon–Sun) with activity dot indicators
   - Day Inspector revealing all tasks, habits, study sessions, and workouts for any selected date
4. **Tasks & Projects:**
   - Multi-project management (`Personal`, `LifeOS`, etc.)
   - Status filters (`All`, `To Do`, `Completed`)
   - Priority tagging (`Urgent`, `High`, `Medium`, `Low`)
5. **Habit Tracker:**
   - Real-date streak calculator (current streak + longest streak)
   - 7-day interactive check-in matrix
   - Category filtering & archive vault
6. **Goal Tracker & Milestones:**
   - Long-term goals with target completion dates
   - Step-by-step milestone checkpoints with automatic percentage calculation
7. **Time Tracker:**
   - Real-time focus stopwatch with millisecond precision
   - Project tagging, focus session notes, and historical time log
8. **Study & Learning Tracker:**
   - Subject logging, chapter notes, and session duration tracking
   - Total hours and weekly study trajectory
9. **Fitness Tracker:**
   - Workouts, running, cycling, swimming, yoga, and walking
   - Duration, calories burned, distance (km), and workout notes
10. **Sleep & Nutrition:**
    - Sleep: Bedtime, wake time, duration (hours), and quality score (1–10)
    - Nutrition: Meals (breakfast, lunch, dinner, snack) and daily water hydration (ml)
11. **Finance Tracker:**
    - Inflows and outflows (income, expense, savings, investments)
    - Net savings balance and categorized transaction history
12. **Journal & Notes:**
    - Daily reflection entries with mood indicator (`Great`, `Good`, `Neutral`, `Low`, `Rough`)
    - Evergreen notes with pinning and category organization
13. **Reminders & Notifications:**
    - Custom time and date scheduling with repetition (`Daily`, `Weekly`, `Monthly`, `None`)
    - Snooze capabilities and completion state
    - In-app notification center + Web Notification API support
    - Quiet hours configuration (`22:00` – `07:00`)
14. **Analytics & Performance Reports:**
    - Recharts dynamic visualizations based exclusively on real user logs
    - Domain distribution pie chart
    - JSON export of complete life records
15. **AI Insights & Life Architecture:**
    - Dynamic intelligent recommendations based on real user activity
    - Keystone habit recommendations and burnout prevention
16. **Profile & Settings:**
    - User details and timezone configuration
    - Supabase URL & Public Anon Key configuration
    - Sound and quiet hours preferences
    - One-click "Zero-Start Reset" to return all counters cleanly to 0
17. **Archive Vault:**
    - Retain and restore archived trackers with full history preservation
18. **7-Step Tracker Creation Wizard:**
    - Guided interactive wizard matching Google Stitch designs
    - Category selection, target values, units, frequencies, start dates, and smart reminders
19. **Login & Authentication System:**
    - Dedicated Login & Registration page matching Stitch design system (`lta_login` and `lta_mobile_login`)
    - "Remember Me on this device" persistent authentication
    - Instant Demo / Guest access for zero-friction evaluation
    - Social sign-in options (Google & Apple)
    - Full sign-in, sign-up, and sign-out controls
20. **Memories Vault (Memored Moments):**
    - Life moments, breakthroughs, habit streaks, and goal milestones preserved in client memory
    - 1-Click "Auto-Memore from Client History" engine converting real user accomplishments into memorable highlights
    - Mood tagging, category filtering, favorites pinning, and search
21. **Client Memory System:**
    - Real-time client memory diagnostics (objects count, footprint in KB, last saved timestamp)
    - Persistent client state across browser restarts and reloads
    - JSON Backup export and JSON memory restoration
22. **PWA Mobile App Experience:**
    - Web App Manifest (`manifest.json`)
    - Mobile viewport optimization and standalone app support

---

## 🗄️ PostgreSQL Database Schema (`supabase/schema.sql`)
The PostgreSQL schema includes complete tables, foreign keys with `ON DELETE CASCADE`, performance indexes, and Row Level Security (RLS) policies:
- `profiles`
- `trackers` & `tracker_entries`
- `tasks`
- `habits` & `habit_logs` (with unique `(habit_id, completed_date)` constraint)
- `goals` & `goal_milestones`
- `study_sessions`
- `fitness_activities`
- `sleep_logs`
- `nutrition_logs`
- `finance_transactions`
- `journal_entries` & `notes`
- `time_entries`
- `reminders` & `notifications`

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Run Calculation Unit Tests
```bash
node --experimental-strip-types test/test-calculations.mjs
```

---

## 📱 Mobile App (Android & iPhone / iOS)

LTA is fully configured as both an installable **PWA (Progressive Web App)** and native **Capacitor Mobile Applications** for Android and iPhone:

### 1. iPhone (iOS)
- **Home Screen Install (PWA):** Open LTA in Safari on your iPhone &rarr; Tap the **Share** button (square with arrow) &rarr; Tap **"Add to Home Screen"** &rarr; Tap **"Add"**. LTA launches in full-screen standalone mode with official touch icon and offline cache!
- **Native Xcode Project:**
  ```bash
  npm run build:mobile
  npm run ios:open
  ```
  Opens `ios/App/App.xcodeproj` directly in Xcode. Connect your iPhone via USB or select any iOS Simulator and hit **Run (⌘R)**.

### 2. Android
- **Home Screen Install (PWA / WebAPK):** Open LTA in Google Chrome on your Android phone &rarr; Tap the **⋮** menu &rarr; Tap **"Install app"** or **"Add to Home screen"**.
- **Native Android Studio Project (APK / AAB):**
  ```bash
  npm run build:mobile
  npm run android:open
  ```
  Opens `android/` directly in Android Studio. Go to **Build** &rarr; **Build Bundle(s) / APK(s)** &rarr; **Build APK(s)** to generate the installable `.apk` file.
