# Vendsys Nayax Challenge (Frontend)
    This repository contains a small React + TypeScript frontend built with Vite. It implements a responsive admin-style UI for managing companies, markets, and POS assets. The UI uses ShadCN components and TailwindCSS for styling, with some custom UI wrappers under `src/components/ui`.

    This README documents how to run the project locally, explains a few design decisions taken during development, and lists assumptions and current limitations.

## Tech stack
    - React 19 + TypeScript
    - Vite (dev server and build)
    - TailwindCSS for styles
    - ShadCN UI components (tabs, select, scroll-area, etc.)
    - react-i18next for localization (locales in `src/locales`)
    - Sonner for toasts

## Getting started

    Prerequisites
    - Node.js (recommended 18+)
    - npm (or any Node package manager)

    Install dependencies

    ```bash
    npm install
    ```

    Run development server (hot reload)

    ```bash
    npm run dev
    ```

    Build for production

    ```bash
    npm run build
    ```

    Preview production build

    ```bash
    npm run preview
    ```

    Lint the project

    ```bash
    npm run lint
    ```

## Project structure (high level)

    - `src/` — application source
      - `components/` — UI components grouped by feature and `ui` primitives wrappers
      - `pages/` — top-level route pages
      - `hooks/` — small reusable hooks (`useAppState`, `use-mobile`, `use-toast`, etc.)
      - `data/` — mock data used by the demo UI
      - `locales/` — i18n JSON files
      - `lib/` — small utilities (e.g. `i18n.ts`, `utils.ts`)

## Design decisions and notes
    - Single-page React app with client-side routing: Vite + React gives a fast local dev experience.
    - TypeScript: chosen for safer refactors and clearer interfaces (types live in `src/types`).
    - TailwindCSS + utility-first styling: quick to iterate UI and maintain consistent spacing/colors.
    - Spacing & design tokens: focused on consistent spacing and adhered to a style guide by creating a small token system for the company's fonts and colors (design tokens). This helps keep typography, color, and spacing consistent across components.
    - ShadCN UI components: accessibility-minded components are wrapped in `src/components/ui/*` to provide consistent styling and a small API surface across the app (e.g. `Tabs`, `ScrollArea`, `Select`).
    - Local UI state: `useAppState` is used as a lightweight app-wide state holder for selected company/market and modal visibility. There is no remote API wiring in this challenge — data is provided by `src/data/mockData.ts`..
    - Inputs, tabs and information distribution: attention was paid to input and tab styling (matching the provided screenshots/prints) and to the visual distribution of information within panels to make details easy to scan on different screen sizes.

  ## Assumptions & limitations

  - Mock data only: The app uses `mockMarkets` and local mock files. There is no backend or persistent storage.
  - Limited validation: Forms are mostly controlled but do not include comprehensive validation rules in this challenge.
  - Not fully production hardened: This is a UI-focused challenge — error handling, auth, and API integration are out of scope.

  ## Where to look in the code

  - `src/components/markets/MarketDetailPanel.tsx` — market details, tabs and scroll area.
  - `src/components/markets/MarketsListPanel.tsx` — market list, filtering and selection.
  - `src/components/ui/` — UI wrappers for ShadCN components (tabs, scroll-area, input, select, etc.).
  - `src/hooks/useAppState.tsx` — lightweight app state used across layout and panels.
