# WEBMAKE Feature Catalog

> **Software Factory as a Service (SFaaS)** — Build software by assembling independent, reusable feature modules.

## Overview

WEBMAKE treats every capability as an **independent module** that can be:

- **Enabled or disabled** per project
- **Customized** via per-project configuration JSON
- **Reused** across templates and client projects
- **Priced** individually (one-time + optional monthly)
- **Resolved** automatically for dependencies and conflicts

Clients browse the **Feature Marketplace**, select modules, preview a live demo, see pricing, and purchase. After payment, the **Build Engine** assembles source code, and **Premium Services** handle hosting, SSL, maintenance, and support.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     FEATURE MARKETPLACE (Web UI)                 │
│  Browse → Filter by Category → View Details → Add to Project    │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                   PLATFORM API (NestJS)                          │
│  GET /v1/modules          — List all modules                     │
│  GET /v1/modules/:key     — Full module specification          │
│  GET /v1/modules/catalog/by-category — Grouped catalog           │
│  POST /v1/modules/resolve-dependencies — Auto-resolve deps       │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│              DATABASE (platform_modules table)                   │
│  moduleKey, pricing, dependencies, businessLogic, APIs, etc.    │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│           SOURCE CODE (/modules/{moduleKey}/)                    │
│  manifest.json → frontend/ → backend/ → database/ → tests/     │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    BUILD ENGINE (BullMQ Worker)                  │
│  Validate → Resolve → Generate → Package → Deliver             │
└─────────────────────────────────────────────────────────────────┘
```

### Module Specification Schema

Each module in the catalog includes:

| Field | Description |
|-------|-------------|
| `moduleKey` | Unique identifier (e.g. `shopping-cart`) |
| `name` | Display name |
| `description` | Short marketplace description |
| `category` | One of 12 categories |
| `subcategory` | Finer grouping (e.g. `checkout`, `auth`) |
| `price` / `monthlyPrice` | One-time and recurring pricing (USD) |
| `dependencies` | Required module keys (auto-added) |
| `conflictsWith` | Mutually exclusive modules |
| `businessLogic` | Summary, rules, workflows, permissions |
| `frontendComponents` | React components with paths |
| `backendServices` | NestJS services with paths |
| `databaseSchema` | Tables, fields, indexes |
| `apis` | REST endpoints (method, path, auth) |
| `implementation` | Tech stack, env vars, integrations |
| `screenshots` / `demoUrl` | Marketplace presentation |
| `sourcePath` | Location in `/modules/` directory |

### Source of Truth

The canonical catalog lives in TypeScript:

```
packages/database/src/feature-catalog/
├── types.ts              # Type definitions
├── builder.ts            # defineModule() + toSeedRecord()
├── index.ts              # FEATURE_CATALOG export
└── categories/
    ├── core.ts           # 20 modules
    ├── communication.ts  # 13 modules
    ├── payment.ts        # 11 modules
    ├── ecommerce.ts      # 15 modules
    ├── crm.ts            # 6 modules
    ├── content.ts        # 6 modules
    ├── booking.ts        # 5 modules
    ├── education.ts      # 6 modules
    ├── community.ts      # 4 modules
    ├── analytics.ts      # 5 modules
    ├── admin.ts          # 5 modules
    └── premium-services.ts # 13 modules
```

Run `npm run db:seed` in `packages/database` to sync catalog → database.

---

## Categories & Module Index

### 1. Core & Foundation (`core`) — 20 modules

| Module Key | Name | Price |
|------------|------|-------|
| `theme-toggle` | Dark Mode / Light Mode | Free |
| `authentication` | Authentication & Authorization | Free |
| `authorization-rbac` | Role-Based Access Control | $29 |
| `user-profiles` | User Profiles | $19 |
| `two-factor-auth` | Two-Factor Authentication | $29 |
| `file-uploads` | File Uploads & Storage | $29 |
| `media-library` | Media Library | $39 |
| `internationalization` | Internationalization (i18n) | $49 |
| `cookie-consent` | Cookie Consent & GDPR | $19 |
| `seo-meta` | SEO & Meta Tags | $29 |
| `global-search` | Global Search | $59 |
| `form-builder` | Form Builder | $49 |
| `email-transactional` | Transactional Email | $29 + $9.99/mo |
| `sms-notifications` | SMS Notifications | $39 + $14.99/mo |
| `webhooks` | Webhooks & Integrations | $39 |
| `api-keys` | API Keys Management | $29 |
| `multi-tenancy` | Multi-Tenancy | $149 |
| `cms-pages` | CMS Pages | $39 |
| `reviews` | Reviews & Ratings | $19 |
| `accessibility` | Accessibility (a11y) | $19 |

### 2. Communication (`communication`) — 13 modules

| Module Key | Name | Price |
|------------|------|-------|
| `chat` | Real-Time Chat | $39 |
| `ai-chatbot` | AI Chat Assistant | $119 + $19.99/mo |
| `voice-calling` | Voice Calling | $79 |
| `video-calling` | Video Calling | $149 |
| `push-notifications` | Push Notifications | $29 + $4.99/mo |
| `in-app-notifications` | In-App Notifications | $19 |
| `email-notifications` | Email Notifications | $19 |
| `announcements` | Announcements & Broadcasts | $29 |
| `comments` | Comments System | $19 |
| `live-streaming` | Live Streaming | $199 + $29.99/mo |
| `social-feed` | Social Feed | $89 |
| `community-forums` | Community Forums | $69 |
| `direct-messaging` | Direct Messaging | $29 |

### 3. Payments & Billing (`payment`) — 11 modules

| Module Key | Name | Price |
|------------|------|-------|
| `payments` | Payment Processing | $49 |
| `subscriptions` | Subscription Management | $69 |
| `invoicing` | Invoicing | $39 |
| `wallet` | Digital Wallet | $59 |
| `coupons` | Coupons & Discounts | $29 |
| `tax-calculation` | Tax Calculation | $49 |
| `multi-currency` | Multi-Currency | $39 |
| `refunds` | Refund Management | $29 |
| `payouts` | Vendor Payouts | $79 |
| `gift-cards` | Gift Cards | $39 |
| `loyalty-points` | Loyalty & Rewards Points | $49 |

### 4. E-Commerce (`ecommerce`) — 15 modules

| Module Key | Name | Price |
|------------|------|-------|
| `ecommerce` | Product Catalog | $99 |
| `product-variants` | Product Variants | $29 |
| `shopping-cart` | Shopping Cart | $39 |
| `checkout` | Checkout Flow | $49 |
| `wishlist` | Wishlist | $19 |
| `inventory` | Inventory Management | $59 |
| `order-management` | Order Management | $49 |
| `shipping-rates` | Shipping Rates | $39 |
| `shipping-tracking` | Shipping Tracking | $29 |
| `returns-rma` | Returns & RMA | $39 |
| `abandoned-cart` | Abandoned Cart Recovery | $49 + $9.99/mo |
| `product-recommendations` | Product Recommendations | $59 |
| `marketplace` | Multi-Vendor Marketplace | $199 + $19.99/mo |
| `digital-downloads` | Digital Downloads | $39 |
| `compare-products` | Product Comparison | $19 |

### 5. CRM & Sales (`crm`) — 6 modules

| Module Key | Name | Price |
|------------|------|-------|
| `crm` | CRM Lead Pipelines | $99 |
| `crm-contacts` | CRM Contacts | $49 |
| `crm-tasks` | CRM Tasks & Activities | $39 |
| `helpdesk` | Help Desk & Ticketing | $79 |
| `crm-email-integration` | CRM Email Integration | $59 + $9.99/mo |
| `crm-reports` | CRM Reports & Forecasting | $49 |

### 6. Content & Publishing (`content`) — 6 modules

| Module Key | Name | Price |
|------------|------|-------|
| `blog` | Blog & Articles | $29 |
| `newsletter` | Newsletter & Campaigns | $49 + $14.99/mo |
| `content-scheduling` | Content Scheduling | $19 |
| `faq` | FAQ & Knowledge Base | $29 |
| `portfolio` | Portfolio & Gallery | $39 |
| `testimonials` | Testimonials | $19 |

### 7. Booking & Scheduling (`booking`) — 5 modules

| Module Key | Name | Price |
|------------|------|-------|
| `booking` | Booking & Appointments | $79 |
| `event-ticketing` | Event Ticketing | $99 |
| `resource-scheduling` | Resource Scheduling | $59 |
| `calendar-sync` | Calendar Sync | $49 + $9.99/mo |
| `waitlist` | Waitlist Management | $19 |

### 8. Learning Management (`education`) — 6 modules

| Module Key | Name | Price |
|------------|------|-------|
| `lms` | Learning Management System | $129 |
| `lms-quizzes` | Quizzes & Assessments | $49 |
| `lms-certificates` | Course Certificates | $39 |
| `lms-live-classes` | Live Classes | $79 |
| `lms-assignments` | Assignments & Submissions | $39 |
| `membership` | Gated Membership | $49 |

### 9. Community & Social (`community`) — 4 modules

| Module Key | Name | Price |
|------------|------|-------|
| `user-groups` | User Groups & Communities | $59 |
| `polls-surveys` | Polls & Surveys | $29 |
| `gamification` | Gamification & Badges | $49 |
| `referral-program` | Referral Program | $49 |

### 10. Analytics & Insights (`analytics`) — 5 modules

| Module Key | Name | Price |
|------------|------|-------|
| `analytics` | Business Analytics Dashboard | $59 |
| `analytics-funnels` | Conversion Funnels | $49 |
| `ab-testing` | A/B Testing | $69 |
| `heatmaps` | Heatmaps & Session Recording | $79 + $19.99/mo |
| `custom-reports` | Custom Reports Builder | $59 |

### 11. Administration (`admin`) — 5 modules

| Module Key | Name | Price |
|------------|------|-------|
| `admin-dashboard` | Admin Dashboard | Free |
| `user-management` | User Management | $29 |
| `settings-panel` | Site Settings Panel | $19 |
| `audit-logs` | Audit Logs | $39 |
| `import-export` | Data Import & Export | $39 |

### 12. Premium Services (`premium-services`) — 13 modules

| Module Key | Name | Price |
|------------|------|-------|
| `domain-registration` | Domain Registration | $15/yr |
| `hosting-deployment` | Hosting & Deployment | $9/mo |
| `ssl-setup` | SSL Certificate Setup | Included |
| `maintenance-bronze` | Bronze Maintenance | $29/mo |
| `maintenance-silver` | Silver Maintenance | $49/mo |
| `maintenance-gold` | Gold Maintenance | $99/mo |
| `maintenance-enterprise` | Enterprise Maintenance | $199/mo |
| `backup-services` | Backup Services | $9.99/mo |
| `security-monitoring` | Security Monitoring | $19.99/mo |
| `performance-optimization` | Performance Optimization | $99 + $14.99/mo |
| `technical-support` | Technical Support | $19/mo |
| `feature-updates` | Feature Updates Service | $29/mo |
| `source-code-delivery` | Source Code Delivery | Included |

**Total: 109 feature modules** across 12 categories.

---

## Client Journey

### 1. Browse Marketplace
- Filter by category, tags, price range
- View module details: description, screenshots, demo URL
- See dependencies (auto-added modules highlighted)
- See conflicts (mutually exclusive options)

### 2. Build Project Configuration
```
POST /api/v1/modules/resolve-dependencies
{ "moduleKeys": ["ecommerce", "shopping-cart", "payments"] }

→ Returns: resolved modules, auto-added deps, total price
```

### 3. Live Demo Preview
- Sandbox environment renders selected modules
- URL: `https://preview.webmake.app/{projectSlug}`
- Updates in real-time as modules are added/removed

### 4. Pricing Calculation
```
TOTAL = MODULE_PRICES + TEMPLATE_PRICE + ASSEMBLY_FEE
      + HOSTING (monthly) + MAINTENANCE (monthly)
      + DOMAIN + TAX - COUPON_DISCOUNT
```

### 5. Purchase & Delivery
1. Payment via Stripe/Razorpay
2. Build job queued (10-step pipeline)
3. Source code ZIP uploaded to R2
4. License key generated
5. Optional: auto-deploy to hosting

### 6. Ongoing Services
- Maintenance subscriptions auto-renew via Stripe
- Backups, security scans, updates run on schedule
- Support tickets via helpdesk module

---

## Module File Structure

Each module in `/modules/{moduleKey}/`:

```
modules/shopping-cart/
├── manifest.json          # Module metadata (mirrors DB record)
├── README.md              # Setup and configuration guide
├── frontend/
│   ├── CartDrawer.tsx
│   └── CartPage.tsx
├── backend/
│   ├── cart.module.ts
│   ├── cart.service.ts
│   └── cart.controller.ts
├── database/
│   └── migrations/
│       └── 001_cart_tables.sql
├── tests/
│   ├── cart.service.spec.ts
│   └── cart.e2e-spec.ts
└── config/
    └── default.config.json
```

See `modules/_template/` for the starter template.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/modules` | List active modules |
| GET | `/api/v1/modules?category=ecommerce` | Filter by category |
| GET | `/api/v1/modules/catalog/by-category` | Grouped catalog |
| GET | `/api/v1/modules/:moduleKey` | Full module specification |
| POST | `/api/v1/modules/resolve-dependencies` | Resolve dependency tree |
| POST | `/api/v1/modules` | Create module (admin) |
| PATCH | `/api/v1/modules/:id` | Update module (admin) |

---

## Dependency Examples

```
shopping-cart → requires: authentication, ecommerce, payments
ai-chatbot    → requires: authentication, chat
marketplace   → requires: authentication, shopping-cart, ecommerce
membership    → requires: authentication, subscriptions
payouts       → requires: authentication, payments, marketplace
```

## Conflict Examples

```
maintenance-bronze  ↔ maintenance-silver ↔ maintenance-gold ↔ maintenance-enterprise
(only one maintenance tier per project)
```

---

## Implementation Phases

| Phase | Modules to Implement First |
|-------|---------------------------|
| MVP | `authentication`, `theme-toggle`, `ecommerce`, `shopping-cart`, `payments`, `hosting-deployment`, `source-code-delivery` |
| Phase 2 | `user-profiles`, `order-management`, `subscriptions`, `blog`, `analytics` |
| Phase 3 | `chat`, `crm`, `booking`, `lms`, `marketplace` |
| Phase 4 | All premium services, AI modules, WebRTC |

---

## Related Documentation

- [plan.md](../plan.md) — Full production blueprint
- [packages/database/src/feature-catalog/](../packages/database/src/feature-catalog/) — Catalog source code
- [modules/_template/](../modules/_template/) — Module scaffold template
