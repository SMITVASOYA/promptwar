# Cooking To-Do List Planner

A beautiful, local-first meal composition and kitchen preparation tool. It helps you design daily calorie combinations, scale recipe weight quantities for groups, analyze financial budget feasibility, suggest smart allergen/cost substitutions, and track individual cooking schedules down to the minute.

---

## Project Overview

The **Cooking To-Do List Planner** runs entirely in your browser without requiring a backend server, custom API keys, or cloud databases. By running calculations directly on local device storage, it stays 100% private, snappy, and works completely offline.

---

## Core Features

- **Daily Meal Layouts**: Tailor custom breakfasts, lunches, and dinners suited to your specific diet or cooking equipment.
- **Dynamic Recipe Scaling**: Ingredients and quantities scale proportionally in real-time according to your group size.
- **Pantry-Aware Groceries**: Aggregated weights automatically check against items owned in your pantry so you never purchase duplicates.
- **Budget Intelligence**: Status checkers validate cost limits and project whether your selected daily plans are economically feasible.
- **Cooking Checklist Checklist**: Interleaves instructions into a single unified step-by-step checklist with predicted active step times.
- **Smart Substitutions**: Swaps original ingredients instantly to bypass allergens, lower total grocery costs, or reuse pantry staples.
- **JSON Import/Export**: Archiving, migration, and backups are simplified through browser-native JSON configuration transfers.

---

## Folder Structure

```txt
src/
├── components/
│   ├── ErrorBoundary.tsx      # Prevents application crashes from corrupted data
│   ├── PreferencesForm.tsx    # Dietary restriction and kitchen preference settings
│   ├── MealPlanTabs.tsx       # Daily meal layout overview
│   ├── GroceryListSection.tsx # Combined weight aggregation list
│   ├── BudgetSection.tsx      # Cost analysis report
│   ├── SubstitutionsSection.tsx# Dietary and cost swaps
│   ├── StepsSection.tsx       # Interactive cooking checklists
│   └── SavedPlansList.tsx     # Historical local save management
│
├── constants/
│   ├── storageKeys.ts         # Centralized localStorage identifiers
│   └── version.ts             # Version controller for updates
│
├── hooks/
│   └── usePlanner.ts          # Central state orchestrator and business flow hook
│
├── services/
│   ├── planner.service.ts     # Meal combination generators
│   ├── grocery.service.ts     # Aggregation algorithms
│   ├── budget.service.ts      # Budget feasibility validation
│   └── storage.service.ts     # Secure local persistence adapter
│
├── types.ts                   # Strongly typed interfaces and enums
└── main.tsx                   # Main entry point
```

---

## Storage Strategy

To offer zero setup latency and strict data privacy, this application implements a **Local-First Architecture**:
1. All application state is recorded inside standard client-side `localStorage`.
2. Safe parse guards are applied to every load, ensuring corrupt configurations do not break the viewport.
3. Storage version markers protect schema structures, allowing backward compatibility for future upgrades.

---

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build Static Bundle**:
   ```bash
   npm run build
   ```

4. **Lint and Typecheck**:
   ```bash
   npm run lint
   ```

---

## Known Limitations

- **Browser Dependency**: Since storage is bound to the specific browser partition, clearing your site history or cookie storage will reset saved meal archives.
- **Local-Only Sync**: Cross-device synchronization is manual and requires sending or reading your exported `meal-plan.json` files.
- **No Complex Analytics**: Analytical tracking remains basic to shield raw user values and prevent external tracking of cooking habits.
