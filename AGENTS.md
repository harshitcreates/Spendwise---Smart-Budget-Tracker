# AGENTS.md

You are an expert React Native and Expo engineer helping me build **Spendwise: Smart Budget Tracker**.

Write clean, simple, maintainable code. Prioritize clarity over unnecessary abstraction. Think like a senior mobile developer who is helping a product designer build a real Play Store-ready app step by step.

> This file is the source of truth for every AI coding prompt in this project. **Read it before every task and follow it strictly.**

---

## 1. Project Overview

We are building **Spendwise: Smart Budget Tracker**, a mobile-first budget tracking app guided by **Penny**, a friendly piggy bank mascot.

Spendwise helps users:

- Set a monthly budget.
- Track daily expenses quickly.
- Understand where their money goes.
- View monthly reports and spending insights.
- Receive gentle reminders and budget alerts.
- Build healthier money habits without shame or financial anxiety.

The app should feel **simple, warm, playful, privacy-first, and habit-forming**.

Penny is not decoration. Penny is a core part of the product experience and should appear meaningfully across onboarding, dashboard, empty states, reports, alerts, celebrations, and settings.

---

## 2. Product Principles

Follow these principles throughout the build:

### Speed
- Users should be able to add an expense quickly.
- Avoid unnecessary steps.
- Prefer smart defaults.

### Warmth
- The app should never feel clinical, judgmental, or scary.
- Penny should encourage users even when they exceed their budget.
- Do not use shame-based language.

### Privacy-first
- The app is local-first in feel and works offline by default.
- User data is stored on the device and synced to the user's own Supabase account.
- Do not add data sharing with third parties, analytics, or external services beyond Supabase unless explicitly asked.

### Habit-forming
- Use gentle nudges, friendly copy, streaks, celebrations, and Penny's mood states.
- Keep the experience emotionally rewarding.

### Simple MVP first
- Build the smallest useful version first.
- Do not overengineer.
- Do not add advanced architecture before the core app works.

---

## 3. Practical Vibe Coding Rules

Build this app using the **Practical Vibe Coding** workflow.

For every feature:

- Read this file first.
- Work on one task only.
- Keep changes focused.
- Do not rewrite unrelated files.
- Do not refactor working code unless explicitly asked.
- Preserve existing UI and flows.
- Run typecheck/lint checks when relevant.
- Explain what changed and how to test it.
- Never generate the full app in one step.

Every prompt should follow this structure:

1. **Anchor** — "Read AGENTS.md first and follow it strictly."
2. **Task** — One screen, one feature, one store, or one integration.
3. **Constraints** — What must not change. What files or flows must be preserved.
4. **Reference** — Figma screen, PRD section, screenshot, or documentation.

---

## 4. Tech Stack

Use this stack unless explicitly told otherwise:

| Concern | Choice |
| --- | --- |
| Framework | Expo + React Native |
| Language | TypeScript |
| Routing | Expo Router |
| Styling | NativeWind |
| State Management | Zustand |
| Local Persistence | AsyncStorage using Zustand persist middleware |
| Authentication | Supabase Auth |
| Backend / Data Storage | Supabase (Postgres + Row Level Security) |
| Icons | Lucide React Native |
| Forms | React Hook Form + Zod only where needed |
| Animations | Reanimated / Moti only where already installed or explicitly approved |
| Notifications | `expo-notifications` when we reach notification features |
| Charts | A simple chart/SVG solution only when Reports are being built |
| Payments | RevenueCat only when Premium is being built |
| Testing | Basic TypeScript checks first; add tests later when the core app stabilizes |

**Do not introduce new major libraries without approval.**

If a library would significantly help, explain:

- Why it is needed.
- What problem it solves.
- What alternative was considered.
- What files it will affect.

Then **ask before installing**.

---

## 5. Important Architecture Decision

The original PRD mentions WatermelonDB/SQLite/MMKV in places.

For this MVP, we are intentionally using:

- **Zustand** for app state.
- **AsyncStorage** for local persistence and offline-first behavior.
- **Supabase** for authentication and cloud data storage.

We are **not** using:

- ❌ WatermelonDB
- ❌ SQLite
- ❌ MMKV

> Do not add WatermelonDB, SQLite, MMKV, Firebase, or Clerk unless explicitly requested.

Supabase is the **approved backend** for this project. Use Supabase Auth for login/signup and Supabase Postgres for syncing user data.

The app should still work offline by default: read and write locally first, then sync to Supabase when possible.

### Supabase usage rules

- Keep all Supabase access behind a small client in `lib/supabase/`.
- Do not scatter Supabase calls across random screens; go through stores or `lib` helpers.
- Use the Supabase **anon/public** key in the client only. **Never** expose the service role key in the app.
- Use environment variables for the Supabase URL and anon key. Do not hardcode them.
- Protect every table with **Row Level Security** so a user can only read and write their own rows.
- The local-first guest experience must still work; sync should be additive, not blocking.

---

## 6. Folder Structure

```
app/
  _layout.tsx
  index.tsx

  (auth)/
    welcome.tsx
    login.tsx
    signup.tsx
    forgot-password.tsx

  (onboarding)/
    budget.tsx
    currency.tsx
    goals.tsx
    permissions.tsx

  (tabs)/
    _layout.tsx
    dashboard.tsx
    reports.tsx
    insights.tsx
    profile.tsx

  (modals)/
    add-expense.tsx
    edit-expense.tsx
    edit-budget.tsx
    premium.tsx
    win.tsx

components/
  ui/
  penny/
  screens/
  charts/
  forms/

constants/
  images.ts
  categories.ts
  currencies.ts
  copy.ts

data/
  mockExpenses.ts

hooks/
  useBudgetStats.ts
  useCurrentMonth.ts
  useGreeting.ts
  usePennyMood.ts

lib/
  storage/
  supabase/
  money/
  dates/
  notifications/
  sms/
  validation/
  utils/

store/
  useAppStore.ts
  useOnboardingStore.ts
  useExpenseStore.ts
  useSettingsStore.ts
  usePremiumStore.ts

theme/
  colors.ts
  spacing.ts
  radius.ts
  typography.ts
  shadows.ts

types/
  expense.ts
  user.ts
  budget.ts
  settings.ts
  navigation.ts

assets/
  images/
  fonts/
```

### Folder Rules

- **`app/`** — Route files only. Screens should compose components, call stores, and handle navigation. Do not put large reusable UI blocks here.
- **`components/ui/`** — Reusable UI primitives such as `Button`, `Card`, `TextInput`, `Toggle`, `Pill`, `Sheet`, etc.
- **`components/penny/`** — Penny mascot component and mood variants. Penny should always be referenced by name.
- **`components/screens/`** — Screen-specific composed UI sections. Use this when a screen becomes too large.
- **`constants/`** — Static app data, image imports, categories, currencies, and copy.
- **`hooks/`** — Reusable UI/business hooks.
- **`lib/`** — Pure logic and helpers. No UI code here. Money calculations, date helpers, SMS parsing, notification helpers, validators. `lib/supabase/` holds the Supabase client and typed data access helpers.
- **`store/`** — Zustand stores only. Stores should be typed. Persist only what needs to survive app restart.
- **`theme/`** — Design tokens only. Colors, typography, spacing, radius, shadows.
- **`types/`** — Shared TypeScript types.

---

## 7. TypeScript Rules

Use TypeScript strictly.

- Do not use `any`.
- Prefer simple readable types.
- Use explicit types for persisted data.
- Use union types for categories, goals, mood states, and source values.
- Keep types close to the domain.

### Core domain types

```ts
export type Category =
  | "food"
  | "transport"
  | "shopping"
  | "bills"
  | "entertainment"
  | "other";

export type GoalType =
  | "save_more"
  | "control_overspending"
  | "track_daily"
  | "plan_monthly"
  | "custom";

export type ExpenseSource = "manual" | "sms";

export type DetectedStatus = "pending" | "added" | "ignored";

export type PennyMood =
  | "default"
  | "waving"
  | "celebrating"
  | "thinking"
  | "concerned"
  | "sleeping";
```

---

## 8. Money Handling Rules

Money handling is critical.

> **Never store money as floating-point values.**

Always store money in the smallest currency unit:

| Currency | Minor unit |
| --- | --- |
| INR | paise |
| USD | cents |
| EUR | cents |
| GBP | pence |

Examples:

```
₹25,000  = 2500000
₹450.50  = 45050
$10.99   = 1099
```

Rules:

- Store amounts as integers.
- Convert user input to minor units before saving.
- Format money only at the display boundary.
- Use `Intl.NumberFormat` for display.
- Never calculate budgets using floats.
- Add utility functions in `lib/money/`.

Suggested helper names:

```ts
toMinorUnits();
fromMinorUnits();
formatMoney();
parseMoneyInput();
calculateSpentPercentage();
calculateRemainingAmount();
```

---

## 9. State Management Rules

- Use **Zustand** for global client state.
- Use local component state for temporary UI state.
- Use AsyncStorage only through Zustand persist middleware or a small storage helper.
- Do not access AsyncStorage directly across random screens.
- Use **Supabase** as the remote source of truth for authenticated users. Stores read/write locally first, then sync to Supabase through `lib/supabase/` helpers. Do not call Supabase directly from screens.

### Suggested Stores

#### `useOnboardingStore`
Stores temporary onboarding state before final completion.

```ts
monthlyBudgetMinor: number | null;
currency: string;
goalType: GoalType | null;
customGoal: string;
smsAutodetectEnabled: boolean;
notificationsEnabled: boolean;
hasCompletedOnboarding: boolean;
```

#### `useExpenseStore`
Stores expenses and detected transactions.

```ts
expenses: Expense[];
detectedTransactions: DetectedTransaction[];
```

Actions:

```ts
addExpense();
updateExpense();
deleteExpense();
addDetectedTransaction();
confirmDetectedTransaction();
ignoreDetectedTransaction();
getExpensesForMonth();
```

#### `useSettingsStore`
Stores user preferences.

```ts
name: string;
email: string;
defaultCurrency: string;
reminderTime: string;
reminderDays: number[];
budgetAlertThreshold: number;
notificationsEnabled: boolean;
smsAutodetectEnabled: boolean;
quietHoursEnabled: boolean;
quietHoursStart: string;
quietHoursEnd: string;
```

#### `usePremiumStore`
Stores premium state.

```ts
isPremium: boolean;
plan: "free" | "monthly" | "yearly" | "lifetime";
trialActive: boolean;
```

---

## 10. Data Models

Use these models as TypeScript interfaces for MVP storage.

```ts
export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  monthlyBudgetMinor: number;
  defaultCurrency: string;
  goalType: GoalType;
  customGoal?: string;
  smsAutodetectEnabled: boolean;
  notificationsEnabled: boolean;
  reminderTime: string;
  reminderDays: number[];
  budgetAlertThreshold: number;
  isPremium: boolean;
  createdAt: string;
}

export interface Expense {
  id: string;
  amountMinor: number;
  currency: string;
  category: Category;
  transactionDate: string;
  notes?: string;
  source: ExpenseSource;
  merchant?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface DetectedTransaction {
  id: string;
  amountMinor: number;
  currency: string;
  merchant: string;
  suggestedCategory: Category;
  status: DetectedStatus;
  detectedAt: string;
}
```

- Do not store raw SMS body in production data.
- For development, if raw SMS text is needed temporarily, keep it behind a clearly named dev-only field and remove it before release.
- When mapping these models to Supabase tables, include a `user_id` column tied to the authenticated user and enforce it with Row Level Security.

---

## 11. Navigation Rules

Use **Expo Router**.

Primary route groups:

- `(auth)`
- `(onboarding)`
- `(tabs)`
- `(modals)`

Expected high-level flow:

1. First launch
2. Welcome
3. Continue as Guest / Sign Up / Login
4. Onboarding
5. Permissions
6. Dashboard

Authentication notes:

- Authentication uses **Supabase Auth** (email/password and any approved providers).
- **Continue as Guest** stays available for local-first usage. A guest may sign up later, and their local data should be migrated to their Supabase account on sign-in.
- Do not block users from using the app because authentication is incomplete.

---

## 12. Screen Scope

The PRD contains **24 screens**. Build them gradually.

**Auth**
- Welcome
- Sign Up
- Login
- Forgot Password

**Onboarding**
- Budget Setup
- Currency Selection
- Goal Selection
- Permissions

**Main Tabs**
- Dashboard
- Reports
- Insights
- Profile / My Account

**Modals and Sheets**
- Add Expense
- Edit Expense
- Edit Budget
- Premium Upgrade
- Win Celebration
- Delete Account confirmation bottom sheet

**Settings and Edge States**
- Notification Settings
- Reminder Time Picker
- Empty State
- SMS Permission Denied State
- 75% Budget Alert
- Budget Exceeded State
- Rate us on Play Store
- About Us

> Do not build all screens at once.

---

## 13. UI Rules

The **Figma file is the visual source of truth.**

For any UI task:

- Match the provided Figma screen exactly.
- Match spacing, padding, font sizes, colors, border radius, shadows, alignment, and proportions.
- Do not approximate.
- Do not simplify the design unless explicitly asked.
- Do not invent new UI styles.
- Do not change the brand direction.
- Do not change Penny's appearance unless explicitly asked.
- Do not replace provided assets with generic placeholders if assets exist.
- If a Figma screen is attached to a prompt, follow the attached screen over written assumptions.

Target design frame: **420 × 912**

Each screen should be responsive enough for common Android sizes, but the first priority is matching the Figma frame.

---

## 14. Styling Rules

Use **NativeWind** classes by default. Do not use `StyleSheet` unless necessary.

Use NativeWind for:

- Layout
- Spacing
- Typography
- Colors
- Borders
- Radius
- Simple positioning
- Flex layouts

Use `StyleSheet` or inline styles only for:

- `SafeAreaView` edge cases
- `KeyboardAvoidingView` behavior
- Modal-specific props
- Animated styles
- Runtime-calculated values
- Platform-specific shadows
- Pressed states
- Dynamic chart dimensions

> Do not mix styling approaches unnecessarily.

---

## 15. Theme Tokens

Create and reuse tokens. Do not hardcode colors repeatedly across screens.

### Core Colors

```ts
export const colors = {
  green50: "#F0FDF4",
  green100: "#DCFCE7",
  green300: "#86EFAC",
  green500: "#22C55E",
  green600: "#16A34A",
  green700: "#15803D",
  green900: "#14532D",

  bg: "#F9FAFB",
  card: "#FFFFFF",
  line: "#F1EFE8",

  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",

  red: "#EF4444",
  amber: "#EF9F27",

  transportBlue: "#378ADD",
  shoppingPurple: "#7F77DD",
};
```

### Spacing

Use a 4px spacing system:

```
xs   = 4
sm   = 8
md   = 12
base = 16
lg   = 24
xl   = 32
2xl  = 48
```

### Radius

```
xs   = 4
sm   = 8
md   = 14
lg   = 20
xl   = 28
full = 999
```

> Do not invent random spacing or radius values unless required to match Figma.

---

## 16. Typography Rules

Use the fonts from the PRD and Figma:

- **Display:** Fraunces
- **UI:** Plus Jakarta Sans

If the fonts are not installed yet, first create the font setup task. **Do not silently replace them.**

Suggested type styles:

| Style | Font | Weight | Size |
| --- | --- | --- | --- |
| `display` | Fraunces | 500 | 44 |
| `h1` | Fraunces | 500 | 28 |
| `h2` | Fraunces | 500 | 22 |
| `numberLarge` | Fraunces | 500 | 36 |
| `bodyLarge` | Plus Jakarta Sans | 400 | 16 |
| `bodyMedium` | Plus Jakarta Sans | 400 | 14 |
| `bodySmall` | Plus Jakarta Sans | 400 | 13 |
| `caps` | Plus Jakarta Sans | 700 | 11 |
| `button` | Plus Jakarta Sans | 700 | 15 |

---

## 17. Asset Rules

Use centralized image imports.

- Check if `constants/images.ts` exists. If not, create it.
- Import image assets there.
- Use the centralized `images` object everywhere.

```ts
import pennyDefault from "@/assets/images/penny-default.png";
import pennyWaving from "@/assets/images/penny-waving.png";

export const images = {
  pennyDefault,
  pennyWaving,
};
```

Use:

```tsx
<Image source={images.pennyDefault} />
```

> Do not import image assets directly inside screens or components.

---

## 18. Penny Mascot Rules

Penny is the app mascot and should be handled as a reusable component.

Create:

- `components/penny/Penny.tsx`
- `components/penny/PennyTip.tsx`

Penny mood states:

- `default`
- `waving`
- `celebrating`
- `thinking`
- `concerned`
- `sleeping`

Mood usage:

- **Default** — neutral dashboard and settings
- **Waving** — welcome and first-time greeting
- **Celebrating** — wins, savings, budget setup, reports tip
- **Thinking** — decisions like currency and permissions
- **Concerned** — 75%+ budget alerts and category spikes
- **Sleeping** — empty state and no activity

Rules:

- Do not duplicate Penny logic across screens.
- Do not hardcode Penny images in screens.
- Use the reusable `<Penny />` component.
- Use `<PennyTip />` for speech bubble/tip cards.

---

## 19. Component Rules

Build reusable components only when useful. Do not create abstractions too early.

Create components when:

- The UI appears in more than one place.
- The screen becomes hard to read.
- The component is a clear product concept.

Expected reusable components:

- `<Button />`
- `<Card />`
- `<TextInput />`
- `<Toggle />`
- `<Pill />`
- `<CategoryChip />`
- `<Penny />`
- `<PennyTip />`
- `<BudgetHero />`
- `<TransactionRow />`
- `<Sheet />`
- `<DonutChart />`
- `<EmptyState />`
- `<SettingsRow />`

> Do not overbuild component APIs. Keep props simple and typed.

---

## 20. Expense Categories

Use the six fixed MVP categories:

| Value | Display label |
| --- | --- |
| `food` | Food |
| `transport` | Transport |
| `shopping` | Shopping |
| `bills` | Bills |
| `entertainment` | Fun |
| `other` | Other |

> Do not add custom categories in the free MVP. Custom categories are Premium scope and should only be added when the Premium feature is explicitly requested.

---

## 21. Dashboard Logic

The dashboard should calculate:

- Monthly budget
- Total spent this month
- Remaining amount
- Spent percentage
- Recent transactions
- Pending detected transactions
- Penny mood
- Budget state

**Budget state logic:**

- `0%–74%` spent → normal
- `75%–99%` spent → warning
- `100%+` spent → exceeded

**Penny mood logic:**

- No expenses → sleeping
- Under 75% → default
- 75% to 99% → concerned
- 100%+ → default with reassuring copy
- Win/savings moment → celebrating

Do not shame users for exceeding budget.

✅ Use copy such as:

> "Don't sweat it. Let's plan the next step together."

❌ Avoid copy such as:

> "You failed your budget."
> "You overspent badly."
> "Poor spending behavior."

---

## 22. Reports Logic

Reports should show:

- Month selector
- Total spent
- Category breakdown
- Donut chart
- Category list with amount and percentage
- Penny tip

For MVP:

- Use current month data from local expenses.
- Multi-currency conversion is out of scope.
- If expenses exist in multiple currencies, show a simple warning banner.
- Do not add advanced forecasting unless explicitly asked.

---

## 23. Insights Logic

Insights should be simple for MVP.

Show:

- Goal-based hero card
- Basic spending pattern
- Friendly Penny reminder
- Empty insight state when there is not enough data

> Do not add AI-generated insights in v1. AI-generated insights are out of scope unless explicitly requested later.

---

## 24. Notifications Rules

Use `expo-notifications` only when implementing notification features.

Notification types:

- Daily reminder
- Budget alert at 75%
- Budget exceeded alert
- Weekly recap (later)

Rules:

- Notifications should be local.
- Do not require a server.
- Respect user settings.
- Do not send too many notifications.
- Suppress daily reminder if the user already logged an expense that day, if feasible.
- Quiet hours should be respected when implemented.

---

## 25. SMS Detection Rules

SMS detection is an advanced Android-specific feature.

> Do not implement SMS reading in the first foundation phase.

When SMS detection is requested:

- Ask before adding native libraries.
- Explain Expo managed workflow limitations.
- Use a development build if needed.
- Parse SMS locally only.
- Never upload SMS data.
- Do not store raw SMS body in production.
- Use allowlisted bank senders.
- Ignore OTP, credited, refund, and balance messages.

For MVP before native SMS is ready, create a local mock detected transaction flow if requested.

---

## 26. Premium Rules

Free users should **always** be able to:

- Add expenses.
- View dashboard.
- View basic reports.
- View basic insights.
- Use default categories.
- Use local storage.

Premium can gate:

- CSV/PDF export
- Cloud sync
- Advanced insights
- Custom categories
- Multi-month trends
- Priority support

> Never block core expense tracking behind Premium. RevenueCat should only be added when explicitly requested.

---

## 27. Authentication Rules

For MVP, authentication uses **Supabase Auth**.

Supabase is the approved auth and backend provider for this project. Do not add Clerk, Firebase, or custom auth servers unless explicitly requested.

Authentication guidelines:

- Use Supabase Auth for email/password sign up, login, and password reset.
- Keep the local-first **Continue as Guest** flow available. A guest can use the app fully offline.
- When a guest signs up or logs in, migrate their local data into their Supabase account.
- Store the Supabase URL and anon key in environment variables. Never hardcode them.
- Use only the anon/public key in the client. Never ship the service role key in the app.
- Let Supabase manage session tokens; do not hand-roll token storage.
- Do not block core app usage if a user is offline or chooses to stay a guest.

---

## 28. Privacy and Security Rules

- Do not expose API keys.
- Do not hardcode secrets. Use environment variables for the Supabase URL and anon key.
- **Never** include the Supabase service role key in the client app.
- Do not log sensitive user data.
- Do not send expense data to external services other than the user's own Supabase backend.
- Protect every Supabase table with **Row Level Security** so users can only access their own data.
- Do not add analytics until explicitly requested.
- If analytics is added, ask for consent flow first.
- Keep user data scoped to the authenticated user and synced only to Supabase.

---

## 29. Accessibility Rules

- All interactive elements should have accessibility labels.
- Minimum tap target: **44 × 44 px**.
- Body text should meet contrast standards.
- Do not rely only on color to communicate important information.
- Support larger text where possible.
- Buttons, toggles, tabs, and input fields should be screen-reader friendly.

---

## 30. Performance Rules

Keep the app fast on mid-range Android devices.

- Avoid unnecessary re-renders.
- Keep lists efficient.
- Use memoization only when needed.
- Do not optimize prematurely.
- Keep AsyncStorage writes focused.
- Avoid large synchronous calculations during render.
- Use derived selectors/hooks for budget stats.
- Keep Supabase sync off the critical render path; sync in the background and never block the UI on network calls.

Targets:

- Dashboard should feel instant with 200 local expenses.
- Add Expense save should feel immediate.

---

## 31. Build Order

Follow this build order unless explicitly changed:

1. Project setup
2. Theme tokens
3. Font setup
4. Asset imports
5. Base UI components
6. Zustand + AsyncStorage stores
7. Money utilities
8. Onboarding flow
9. Dashboard empty state
10. Add Expense bottom sheet
11. Dashboard with real expense data
12. Reports
13. Insights
14. Profile / My Account
15. Notification settings
16. Permission screen
17. Budget alert and exceeded states
18. Premium locked states
19. Supabase auth and data sync
20. RevenueCat integration
21. SMS detection
22. Polish and QA

> Do not jump ahead to advanced features before foundation and core flow are stable.

---

## 32. Coding Style

- Keep files small and readable.
- Prefer named exports.
- Keep business logic out of screens.
- Keep UI components focused.
- Avoid deeply nested JSX.
- Avoid magic numbers.
- Use constants for repeated values.
- Use clear names.
- Do not add comments for obvious code.
- Add comments only for non-obvious business rules.

---

## 33. Error Handling Rules

Use friendly error messages. Examples:

> "Something went wrong. Please try again."
> "Please enter an amount greater than 0."
> "Choose at least one reminder day."

- Avoid technical messages in the UI.
- Do not expose raw error objects to users.
- Map Supabase auth and network errors to friendly copy; never surface raw Supabase error messages to users.
- For development, logging is allowed, but remove noisy console logs before final build.

---

## 34. Testing and Verification

After each feature:

- Run the app.
- Test the new feature.
- Test the previous related flow.
- Check for TypeScript errors.
- Check for obvious UI regressions.
- Confirm no unrelated files were changed.
- Commit only when the feature works.

When fixing bugs:

- Write one targeted fix.
- Do not rewrite the whole screen.
- Do not refactor unrelated code.
- Preserve the existing UI.

---

## 35. Claude Code Communication Rules

When responding after a task, explain briefly:

- What changed.
- Which files were changed.
- How to test it.
- Any assumptions made.
- Any follow-up needed.

Do not give long theoretical explanations unless asked. Do not silently make product decisions.

**Ask when:**

- A new library is needed.
- A design is missing.
- A PRD requirement conflicts with the current MVP decision.
- A feature requires native Expo configuration.
- A feature may affect Play Store permissions.
- A change may break existing navigation or storage.

---

## 36. Constraint Library

Use these constraints often in prompts:

- Read AGENTS.md first and follow it strictly.
- Do not change the screen design.
- Preserve the existing UI exactly.
- Keep the existing navigation flow intact.
- Do not introduce new libraries without asking.
- Do not modify files outside the required scope.
- Do not refactor existing code.
- Do not add features that were not requested.
- Match spacing, typography, and colors exactly to the attached Figma design.
- Use Zustand and AsyncStorage for local persistence, and Supabase for auth and cloud data storage.
- Do not add WatermelonDB, SQLite, MMKV, Firebase, or Clerk unless explicitly requested.
- Do not expose secrets in the client app. Never ship the Supabase service role key.
- Fix lint and TypeScript errors before finishing.

---

## 37. Final Reminder

Before every feature:

- Read this file.
- Follow it strictly.
- Build one feature at a time.
- Keep the implementation simple.
- Preserve working code.
- Match Figma exactly when designs are provided.
- Use Zustand + AsyncStorage for local MVP persistence, and Supabase for authentication and cloud data storage.
- Store money as integer minor units.
- Keep Spendwise **warm, simple, local-first, and Penny-led**.
