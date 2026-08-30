# Product Admin Application - AiVinix Assignment

A responsive, high-performance Product Admin dashboard built with **React 18**, **Vite**, **TypeScript**, **React Router v6**, **TanStack Query (v5)**, **Zustand**, and **Tailwind CSS**.

Design Aesthetic: Modern, high-end UI with a curated **feminine color palette** (Rose, Warm Blush, Soft Magenta, Soft Lavender, Charcoal Slate), custom glassmorphism components, and zero watermarks.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/AiVinix/aivinix-frontend-assignment-brief.git
   cd aivinix-frontend-assignment-brief
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build:
   ```bash
   npm run preview
   ```

---

## 🛠️ Project Structure & Architecture

```text
├── src/
│   ├── api/
│   │   └── client.ts            # REST fetch client connected to https://187.127.214.49
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Header search bar with search button & quick action routes
│   │   │   ├── Sidebar.tsx      # Collapsible navigation sidebar (persisted state)
│   │   │   └── MainLayout.tsx   # Shell layout container
│   │   ├── products/
│   │   │   ├── ProductFilterBar.tsx # Search, category, status, & sorting controls
│   │   │   ├── ProductTable.tsx # Responsive table (desktop) / card grid (mobile)
│   │   │   └── ProductForm.tsx  # Product creation & editing form with validation
│   │   └── ui/
│   │       ├── Modal.tsx
│   │       ├── DeleteConfirmModal.tsx # Confirmation modal before deleting records
│   │       └── Toast.tsx        # Action notification toast system
│   ├── hooks/
│   │   └── useProducts.ts       # TanStack Query hooks (caching, stale time, invalidation)
│   ├── pages/
│   │   ├── ProductListPage.tsx   # /products - Search, filter, sort, paginate & CRUD table
│   │   ├── ProductDetailPage.tsx # /products/:id - Product detail breakdown & history
│   │   ├── ProductCreatePage.tsx # /products/new - Form for new product creation
│   │   ├── ProductEditPage.tsx   # /products/:id/edit - Form for product modification
│   │   ├── FavoritesPage.tsx     # /favorites - Saved favorite products (localStorage)
│   │   ├── RecentlyViewedPage.tsx# /recently-viewed - Browsing history log (localStorage)
│   │   └── NotFoundPage.tsx     # 404 fallback page
│   ├── store/
│   │   └── useAppStore.ts       # Zustand store backed by localStorage
│   ├── types/
│   │   └── product.ts           # TypeScript interfaces for Product, Params, API Responses
│   ├── App.tsx                  # React Router setup & QueryClientProvider
│   └── main.tsx
```

---

## ✨ Features Completed

### 1. Data Fetching & Real-time Integration (TanStack Query v5)
- Connected to live backend at `https://187.127.214.49`.
- Query caching with automatic cache invalidation on `create`, `update`, and `delete` mutations.
- Graceful loading skeletons, empty states, and network error handling.

### 2. Interactive Product Table & URL Query Synchronization
- **Search**: Search products by name (with dedicated search button & real-time input).
- **Category Filter**: Filter by product categories (`Accessories`, `Audio`, `Office`, `Displays`, etc.).
- **Status Filter**: Filter by `active` or `inactive` states.
- **Sorting**: Sort by `createdAt`, `price`, `stock`, `name`, `category`, or `status` in `asc` or `desc` order.
- **Pagination**: Server-side pagination with previous/next page navigation.
- **URL Parameter Sync**: Search, filters, sort keys, and page numbers synchronize cleanly with browser URL parameters (`/products?search=monitor&status=active&sortBy=price&sortOrder=desc&page=1`).

### 3. Comprehensive Product CRUD & Validation
- **Create**: Add new products with validation (Name >= 3 chars, Price > 0, Stock >= 0 integer, Description max 500 chars).
- **Edit**: Pre-populated form to update existing products with real-time error feedback.
- **Delete**: Confirmation modal dialog to prevent accidental deletion.
- **Validation Handling**: Handles field-level validation as well as HTTP 400 validation error responses from backend API.

### 4. State Management & `localStorage` Persistence (Zustand)
- **Favorites**: Toggle product bookmarking. Persisted to `localStorage` under `aivinix_product_admin_storage`.
- **Recently Viewed**: Automatically logs inspected products to browsing history (up to 20 items), persisted in `localStorage`.
- **Sidebar Toggle**: Persisted collapse/expand preference for navigation sidebar.

### 5. Responsive Design & Feminine Color Palette
- Optimized viewports: Mobile (`390px`), Tablet (`768px`), Desktop (`1440px`).
- Elegant desktop table transforms into mobile-friendly card layout on small screens.
- Palette: Soft Rose (`#F43F5E`), Warm Blush (`#FFF1F2`), Soft Lavender (`#FAF5FF`), Slate Charcoal typography.
- Watermark-free design with clean branding.

---

## 🤖 AI Usage Note

- **AI Tools Used**: Antigravity AI Pair Programmer (powered by Google DeepMind model).
- **Purpose**: Assisting with project architecture design, TypeScript type definitions, state management structure (Zustand + `localStorage`), and styling with Tailwind CSS.
- **Validation Example**: When drafting the product filtering and URL parameter synchronization, AI initially suggested a client-side filter logic. I rejected this suggestion in favor of passing query parameters directly to the hosted API (`GET /products?search=...&category=...&status=...&sortBy=...&page=...`), aligning with the server-side API capabilities specified in the assignment brief.

---

## 📩 Submission Info

- **Repository**: [https://github.com/AiVinix/aivinix-frontend-assignment-brief](https://github.com/AiVinix/aivinix-frontend-assignment-brief)
- **Contact Email**: `recruit@aivinix.com`
