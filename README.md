# Tech-Hiem — React Native (Expo) Migration

A faithful **React Native (Expo Router + TypeScript)** migration of the Kotlin/Jetpack
Compose **ECommerce ("Tech-Hiem")** Android app located in the sibling `ECommerce/`
folder. The original Kotlin project is **untouched**; all code here is new.

## Tech Stack

| Concern | Library |
| --- | --- |
| Navigation | **Expo Router** (file-based, typed routes) |
| Language | **TypeScript** (strict) |
| Server state / data fetching | **@tanstack/react-query** |
| HTTP | **Axios** |
| Forms | **React Hook Form** |
| Validation / schemas | **Zod** |
| Client state | **Zustand** (persisted) |
| Local persistence | **AsyncStorage** |
| Styling | **NativeWind** (Tailwind) |
| Animations | **React Native Reanimated** |
| Vector graphics | **React Native SVG** |

## Getting Started

```bash
npm install
npm start          # then press a / i / w, or scan the QR with Expo Go
```

Other scripts: `npm run android`, `npm run ios`, `npm run web`, `npm run typecheck`.

## Architecture

The folder structure mirrors the original Kotlin clean-architecture modules
(`domain`, `data`, `feature/*`, `core/*`):

```
app/                         # Expo Router routes (≈ navigation graph + screens)
  index.tsx                  # Splash (auth gate)          ← feature/splash
  auth.tsx                   # Sign in                     ← feature/auth
  (tabs)/                    # 5-tab shell                 ← app/main/MainScreen
    index.tsx                #   Home                      ← feature/home
    articles.tsx             #   Articles                  ← feature/article
    search.tsx               #   Search                    ← feature/search
    favorites.tsx            #   Favorite                  ← feature/favorites
    account.tsx              #   Account                   ← feature/account
  product/[id].tsx           # Product detail              ← feature/products
  products/[category].tsx    # Catalog / all products      ← feature/products
  categories.tsx             # Categories                  ← feature/categories
  cart.tsx                   # Cart                        ← feature/cart
  checkout.tsx               # Checkout                    ← feature/checkout
  order-success.tsx          # Order success               ← feature/checkout
  orders/index.tsx           # Order history               ← feature/orders
  orders/[id].tsx            # Order details               ← feature/orders
  account/address-book.tsx   # Address book                ← feature/account
  account/faq.tsx            # FAQ                         ← feature/account
  account/help-center.tsx    # Help center                 ← feature/account
  account/payment-methods.tsx# Payment methods             ← feature/account
  account/theme.tsx          # Theme & appearance          ← feature/theme

src/
  domain/
    models/      # Zod schemas + types       ← domain/model/*
    logic/       # Pure business logic       ← domain/usecase/* (cart, checkout, search…)
  data/
    api/         # Axios clients             ← data NetworkModule
    remote/      # dev.to article API        ← ArticleApiService / RemoteDataSource
    repositories/# Repositories              ← data/repository/*Impl
    seed/        # Local product catalog     ← (replaces Firestore products/categories)
    dummy/       # FAQ / Help / Payments     ← data/dummy/*
    local/       # AsyncStorage helpers      ← Room / DataStore
  store/         # Zustand stores            ← ViewModels + Room/DataStore state
  query/         # React Query client + hooks
  theme/         # Design system             ← core/ui Color.kt / Theme.kt
  components/    # Shared UI                  ← core/common components
  utils/
```

## Behavior parity notes

The business logic was ported 1:1 from the Kotlin use cases:

- **Cart** — merge-on-add by `productId_color`, `computeCartSummary` with the
  `$4.00` service fee (`OrderPricing.SERVICE_FEE`).
- **Checkout** — the Konform validation rules are reproduced with Zod (same
  field rules and error hints); `computeCheckoutTotal`, `buildOrderFromCheckout`.
- **Search / Catalog / Home / Categories / Address** — filter, sort and selection
  helpers match the originals.
- **Catalog queries** — `getNewProducts` (by date), `getDiscountedProducts`,
  `getBestSellingProducts` (by `numberSale`), `getMostSearchedProducts`
  (by `numSearch`), `getInStockProducts` — same semantics as the Firestore source.
- **FAQ / Help Center / Payment Methods** — content copied verbatim from the
  Kotlin dummy data.
- **Theme** — Light/Dark/System modes + selectable accent color, persisted (was
  Jetpack DataStore, now AsyncStorage via Zustand).

## Backend differences (intentional)

The Kotlin app uses **Firebase Auth (Google Sign-In)** and **Firestore** for
products, categories, orders and favorites. The requested RN stack is REST-based
(Axios + React Query) and does not include Firebase, and the Firestore backend is
not reachable from this migration, so:

- **Products & categories** are served from a local seed catalog
  (`src/data/seed/catalog.ts`) queried with the *same* semantics. Point
  `productRepository` / `categoryRepository` at an Axios REST endpoint to go live.
- **Articles** use the **real** `dev.to` API over Axios (as in the original).
- **Cart & addresses** are local-only — identical to the original (they were
  Room-only in Kotlin).
- **Orders & favorites** persist locally via AsyncStorage.
- **Auth** is a local session (React Hook Form + Zod form, plus a one-tap demo
  sign-in) instead of Google Sign-In, preserving the splash → auth → main gate
  and logout flow.
