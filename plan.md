# WEBMAKE (Nexsembly) — Production Master Blueprint v1.0
### "Build Software by Assembly" | Software Factory as a Service (SFaaS)

---

## Table of Contents

1. [Product Vision & Goals](#1-product-vision--goals)
2. [Tech Stack (Refined & Cost-Optimized)](#2-tech-stack-refined--cost-optimized)
3. [Monorepo Architecture](#3-monorepo-architecture)
4. [Database Design (Prisma Schema)](#4-database-design-prisma-schema)
5. [API Design & Conventions](#5-api-design--conventions)
6. [Authentication & Authorization](#6-authentication--authorization)
7. [Module System & Marketplace](#7-module-system--marketplace)
8. [Pricing Engine](#8-pricing-engine)
9. [Build Engine](#9-build-engine)
10. [Deployment Engine](#10-deployment-engine)
11. [Billing Engine](#11-billing-engine)
12. [AI Recommendation Engine](#12-ai-recommendation-engine)
13. [Domain & Hosting Engine](#13-domain--hosting-engine)
14. [Admin & Customer Dashboards](#14-admin--customer-dashboards)
15. [Security Implementation](#15-security-implementation)
16. [Real-Time & Notifications](#16-real-time--notifications)
17. [Phased Development Roadmap](#17-phased-development-roadmap)
18. [Deployment Strategy & Infrastructure](#18-deployment-strategy--infrastructure)
19. [CI/CD Pipeline](#19-cicd-pipeline)
20. [Monitoring & Observability](#20-monitoring--observability)
21. [Backup & Disaster Recovery](#21-backup--disaster-recovery)
22. [Coding Standards & Conventions](#22-coding-standards--conventions)
23. [Environment Variables Reference](#23-environment-variables-reference)
24. [Future Roadmap (V2–V5)](#24-future-roadmap-v2v5)

---

## 1. Product Vision & Goals

### What is WEBMAKE?

WEBMAKE is a **Software Factory as a Service (SFaaS)** platform where users describe what software they need, select templates and feature modules, pay once (or subscribe), and receive a **fully built, deployed, and hosted software product** — without writing a single line of code.

Think of it like: **Lego bricks for software.** Each "brick" (module) snaps onto others to form a complete product.

### Core Value Proposition

| Customer Type | Problem Solved |
|---|---|
| Startups | Get MVP software without hiring developers |
| Agencies | Rapidly deliver client projects with white-label options |
| Enterprises | Standardize internal tooling with managed deployments |
| Solopreneurs | Launch SaaS products affordably |

### MVP Goal (What to build first)

The MVP must prove the core loop:
> **Register → Select Template → Pick Modules → Pay → Receive Deployed Software**

Everything else is an enhancement on top of this loop.

---

## 2. Tech Stack (Refined & Cost-Optimized)

### Frontend

| Technology | Purpose | Why |
|---|---|---|
| **Next.js 15 (App Router)** | Customer Dashboard, Landing Page, Admin | Industry standard, free, great DX |
| **TypeScript** | Type safety across entire frontend | Catches bugs before runtime |
| **Tailwind CSS v4** | Styling | Fastest way to build good-looking UIs |
| **ShadCN UI** | Component library | Free, copy-paste, fully customizable |
| **Zustand** | Client-side state management | Simple, minimal boilerplate |
| **React Hook Form + Zod** | Forms + validation | Best combo for form handling |
| **TanStack Query** | Server state / data fetching | Handles caching, refetching automatically |
| **Socket.IO Client** | Real-time updates (build progress, notifications) | Pairs perfectly with NestJS Socket.IO |

### Backend

| Technology | Purpose | Why |
|---|---|---|
| **NestJS** | Main API server | Modular, TypeScript-native, opinionated (reduces decisions) |
| **TypeScript** | Type safety | Mandatory across full stack |
| **Prisma ORM** | Database access layer | Best-in-class DX for TypeScript + PostgreSQL |
| **Passport.js** | Authentication strategies | NestJS native integration |
| **class-validator + class-transformer** | DTO validation | NestJS standard approach |

### Infrastructure

| Technology | Purpose | Cost |
|---|---|---|
| **PostgreSQL 16** | Primary database | Free (self-host) |
| **Redis 7** | Caching + BullMQ queues | Free (self-host) |
| **Cloudflare R2** | File/asset storage | Free tier: 10GB/month |
| **BullMQ** | Job queues (build, deploy, email) | Free (uses Redis) |
| **Socket.IO** | WebSocket server | Free |

### AI

| Technology | When to Use | Cost |
|---|---|---|
| **Google Gemini API** | AI recommendations (cheapest) | Pay per token |
| **OpenAI GPT-4o-mini** | Fallback / specific tasks | Pay per token |

### Payments

| Technology | Region | Notes |
|---|---|---|
| **Stripe** | Global | Industry standard, excellent docs |
| **Razorpay** | India | Use for Indian customers (lower fees) |

### Deployment (MVP vs. Production)

| Phase | Platform | Monthly Cost |
|---|---|---|
| **MVP** | Railway.app or Render.com | $5–$20/month |
| **Growth** | Hetzner VPS (CX21: 2 vCPU, 4GB RAM) | ~$6/month |
| **Scale** | Hetzner + Kubernetes (k3s) | ~$20–50/month |

### Monitoring (Free Tier First)

| Tool | Purpose | Cost |
|---|---|---|
| **Sentry** | Error tracking | Free tier: 5K errors/month |
| **Uptime Robot** | Uptime monitoring | Free tier: 50 monitors |
| **Grafana + Prometheus** | Metrics (add at scale) | Free (self-hosted) |

---

## 3. Monorepo Architecture

Use a **Turborepo monorepo** to share code between apps. This is simpler than Nx for beginners.

```
webmake/
├── apps/
│   ├── web/                    # Next.js - Customer Dashboard & Landing
│   ├── admin/                  # Next.js - Admin Dashboard
│   └── api/                    # NestJS - Backend API
├── packages/
│   ├── database/               # Prisma schema + generated client
│   ├── types/                  # Shared TypeScript types/interfaces
│   ├── utils/                  # Shared utility functions
│   ├── validators/             # Shared Zod schemas
│   └── ui/                     # Shared ShadCN components
├── modules/                    # Platform feature modules (the "bricks")
│   ├── authentication/
│   ├── payments/
│   ├── wallet/
│   ├── chat/
│   └── [module-name]/
├── infrastructure/
│   ├── docker/
│   │   ├── docker-compose.dev.yml
│   │   ├── docker-compose.prod.yml
│   │   └── Dockerfile.api
│   └── scripts/
│       ├── seed.ts
│       └── deploy.sh
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── turbo.json
├── package.json
└── .env.example
```

---

## 4. Database Design (Prisma Schema)

```prisma
// packages/database/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================
// ENUMS
// ============================================================

enum UserRole {
  SUPER_ADMIN
  ADMIN
  SUPPORT_AGENT
  CUSTOMER
  AGENCY
}

enum UserStatus {
  ACTIVE
  SUSPENDED
  PENDING_VERIFICATION
}

enum ProjectStatus {
  DRAFT
  PENDING_PAYMENT
  BUILD_QUEUED
  BUILDING
  BUILD_FAILED
  DEPLOYING
  LIVE
  SUSPENDED
  ARCHIVED
}

enum PaymentStatus {
  PENDING
  COMPLETED
  FAILED
  REFUNDED
  PARTIALLY_REFUNDED
}

enum PaymentProvider {
  STRIPE
  RAZORPAY
  MANUAL
}

enum BillingType {
  ONE_TIME
  MONTHLY
  YEARLY
  USAGE_BASED
}

enum DeploymentStatus {
  QUEUED
  PROVISIONING
  DEPLOYING
  LIVE
  FAILED
  ROLLED_BACK
}

enum DomainStatus {
  PENDING
  ACTIVE
  EXPIRED
  TRANSFERRED
}

enum LicenseType {
  HOSTED        // No source code
  DEVELOPER     // Limited source code
  AGENCY        // Full source code
  ENTERPRISE    // Full ownership
}

enum TicketStatus {
  OPEN
  IN_PROGRESS
  WAITING_CUSTOMER
  RESOLVED
  CLOSED
}

enum TicketPriority {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

enum BuildStatus {
  QUEUED
  PROCESSING
  SUCCESS
  FAILED
}

enum NotificationType {
  BUILD_COMPLETE
  BUILD_FAILED
  PAYMENT_SUCCESS
  PAYMENT_FAILED
  DEPLOYMENT_LIVE
  DOMAIN_EXPIRING
  SUBSCRIPTION_RENEWING
  SUBSCRIPTION_CANCELLED
  TICKET_REPLY
  SYSTEM_ALERT
}

enum MaintenancePlan {
  BRONZE
  SILVER
  GOLD
  ENTERPRISE
}

// ============================================================
// USERS & AUTH
// ============================================================

model User {
  id                String    @id @default(cuid())
  email             String    @unique
  passwordHash      String?   // Null for OAuth-only users
  firstName         String
  lastName          String
  phone             String?
  avatar            String?
  role              UserRole  @default(CUSTOMER)
  status            UserStatus @default(PENDING_VERIFICATION)
  emailVerifiedAt   DateTime?
  twoFactorEnabled  Boolean   @default(false)
  twoFactorSecret   String?   // TOTP secret (encrypted)
  timezone          String    @default("UTC")
  locale            String    @default("en")
  
  // Agency-specific fields
  agencyName        String?
  agencyLogo        String?
  
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  deletedAt         DateTime? // Soft delete
  
  // Relations
  oauthAccounts     OAuthAccount[]
  refreshTokens     RefreshToken[]
  projects          Project[]
  payments          Payment[]
  subscriptions     Subscription[]
  domains           Domain[]
  licenses          License[]
  apiKeys           ApiKey[]
  tickets           SupportTicket[]
  notifications     Notification[]
  activityLogs      ActivityLog[]
  
  @@map("users")
}

model OAuthAccount {
  id           String  @id @default(cuid())
  userId       String
  provider     String  // "google", "github"
  providerId   String  // External user ID
  accessToken  String?
  refreshToken String?
  
  user         User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@unique([provider, providerId])
  @@map("oauth_accounts")
}

model RefreshToken {
  id          String    @id @default(cuid())
  userId      String
  token       String    @unique // Hashed
  userAgent   String?
  ipAddress   String?
  expiresAt   DateTime
  revokedAt   DateTime?
  
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  createdAt   DateTime  @default(now())
  
  @@map("refresh_tokens")
}

model EmailVerification {
  id        String   @id @default(cuid())
  email     String
  token     String   @unique
  expiresAt DateTime
  usedAt    DateTime?
  
  createdAt DateTime @default(now())
  
  @@map("email_verifications")
}

model PasswordReset {
  id        String   @id @default(cuid())
  email     String
  token     String   @unique // Hashed
  expiresAt DateTime
  usedAt    DateTime?
  
  createdAt DateTime @default(now())
  
  @@map("password_resets")
}

// ============================================================
// TEMPLATES
// ============================================================

model Template {
  id                  String   @id @default(cuid())
  name                String
  slug                String   @unique
  description         String
  longDescription     String?  @db.Text
  thumbnail           String?  // Cloudflare R2 URL
  previewImages       String[] // Array of image URLs
  category            String   // "ecommerce", "lms", "crm", etc.
  tags                String[]
  
  basePrice           Decimal  @default(0) @db.Decimal(10, 2)
  recommendedModuleIds String[] // IDs of recommended modules
  
  isActive            Boolean  @default(true)
  isFeatured          Boolean  @default(false)
  sortOrder           Int      @default(0)
  
  createdBy           String?  // Admin user ID
  createdAt           DateTime @default(now())
  updatedAt           DateTime @updatedAt
  
  // Relations
  projects            Project[]
  
  @@map("templates")
}

// ============================================================
// PLATFORM MODULES (The "Bricks")
// ============================================================

model PlatformModule {
  id              String   @id @default(cuid())
  moduleKey       String   @unique // "authentication", "payments", "wallet"
  name            String
  description     String
  longDescription String?  @db.Text
  icon            String?
  thumbnail       String?
  
  version         String   @default("1.0.0")
  category        String   // "core", "payment", "communication", "analytics"
  tags            String[]
  
  price           Decimal  @db.Decimal(10, 2) // One-time price
  monthlyPrice    Decimal? @db.Decimal(10, 2) // Optional recurring
  
  // Module capabilities
  hasFrontend     Boolean  @default(true)
  hasBackend      Boolean  @default(true)
  hasDatabase     Boolean  @default(true)
  
  // Dependencies: array of moduleKey strings
  dependencies    String[] // e.g., ["authentication"] for wallet module
  
  // Module files location in the repo
  sourcePath      String?  // Path within /modules/ directory
  
  isActive        Boolean  @default(true)
  isFeatured      Boolean  @default(false)
  sortOrder           Int      @default(0)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Relations
  projectModules  ProjectModule[]
  
  @@map("platform_modules")
}

// ============================================================
// PROJECTS
// ============================================================

model Project {
  id              String        @id @default(cuid())
  userId          String
  templateId      String?
  
  name            String
  description     String?
  slug            String        @unique // Used in URLs
  status          ProjectStatus @default(DRAFT)
  
  // Configuration stored as JSON
  config          Json          @default("{}")
  
  // Pricing snapshot at time of purchase
  pricingSnapshot Json?
  
  // Versioning
  currentVersion  Int           @default(1)
  
  // Timestamps
  paidAt          DateTime?
  buildStartedAt  DateTime?
  builtAt         DateTime?
  deployedAt      DateTime?
  
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
  deletedAt       DateTime?     // Soft delete
  
  // Relations
  user            User          @relation(fields: [userId], references: [id])
  template        Template?     @relation(fields: [templateId], references: [id])
  modules         ProjectModule[]
  versions        ProjectVersion[]
  deployments     Deployment[]
  licenses        License[]
  buildJobs       BuildJob[]
  payments        Payment[]
  domains         Domain[]
  maintenanceSubs MaintenanceSubscription[]
  
  @@map("projects")
}

model ProjectModule {
  id             String         @id @default(cuid())
  projectId      String
  moduleId       String
  
  // Was this auto-added by dependency resolution?
  isAutoAdded    Boolean        @default(false)
  // Was this explicitly chosen by user?
  isUserSelected Boolean        @default(true)
  
  // Configuration for this module in this project
  config         Json           @default("{}")
  
  installedAt    DateTime       @default(now())
  
  project        Project        @relation(fields: [projectId], references: [id], onDelete: Cascade)
  module         PlatformModule @relation(fields: [moduleId], references: [id])
  
  @@unique([projectId, moduleId])
  @@map("project_modules")
}

model ProjectVersion {
  id          String   @id @default(cuid())
  projectId   String
  version     Int
  description String?  // "Added Chat module", "Upgraded to v2.0"
  
  // Snapshot of modules at this version
  moduleIds   String[]
  
  // Build artifact reference
  artifactUrl String?  // Cloudflare R2 URL to source code ZIP
  
  createdAt   DateTime @default(now())
  
  project     Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  
  @@unique([projectId, version])
  @@map("project_versions")
}

// ============================================================
// PRICING
// ============================================================

model PricingRule {
  id           String   @id @default(cuid())
  ruleKey      String   @unique // "assembly_fee", "tax_rate_in", "domain_margin"
  name         String
  description  String?
  value        Decimal  @db.Decimal(10, 4) // Numeric value (amount or %)
  isPercentage Boolean  @default(false)
  currency     String   @default("USD")
  isActive     Boolean  @default(true)
  
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  
  @@map("pricing_rules")
}

model Coupon {
  id               String    @id @default(cuid())
  code             String    @unique
  description      String?
  
  discountType     String    // "FLAT" or "PERCENTAGE"
  discountValue    Decimal   @db.Decimal(10, 2)
  maxUsageCount    Int?      // null = unlimited
  usageCount       Int       @default(0)
  maxUsagePerUser  Int       @default(1)
  
  minimumOrderValue Decimal? @db.Decimal(10, 2)
  
  validFrom        DateTime
  validUntil       DateTime?
  
  isActive         Boolean   @default(true)
  
  createdAt        DateTime  @default(now())
  updatedAt        DateTime  @updatedAt
  
  // Relations
  payments         Payment[]
  
  @@map("coupons")
}

// ============================================================
// PAYMENTS & BILLING
// ============================================================

model Payment {
  id                String        @id @default(cuid())
  userId            String
  projectId         String?
  couponId          String?
  
  amount            Decimal       @db.Decimal(10, 2)
  currency          String        @default("USD")
  
  provider          PaymentProvider
  providerPaymentId String?       @unique // Stripe/Razorpay payment ID
  providerOrderId   String?       // Stripe PaymentIntent / Razorpay Order ID
  
  status            PaymentStatus @default(PENDING)
  
  // Breakdown for invoice
  breakdown         Json
  
  invoiceUrl        String?
  receiptUrl        String?
  
  failureReason     String?
  refundedAmount    Decimal?      @db.Decimal(10, 2)
  refundedAt        DateTime?
  
  metadata          Json          @default("{}")
  
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
  
  user              User          @relation(fields: [userId], references: [id])
  project           Project?      @relation(fields: [projectId], references: [id])
  coupon            Coupon?       @relation(fields: [couponId], references: [id])
  
  @@map("payments")
}

model Subscription {
  id                   String      @id @default(cuid())
  userId               String
  planId               String
  
  status               String      // "active", "past_due", "cancelled", "trialing"
  billingType          BillingType
  
  providerSubscriptionId String?   @unique // Stripe subscription ID
  
  currentPeriodStart   DateTime
  currentPeriodEnd     DateTime
  cancelAtPeriodEnd    Boolean     @default(false)
  cancelledAt          DateTime?
  trialEndsAt          DateTime?
  
  // What this subscription covers
  projectId            String?     // If project-specific
  featureType          String      // "hosting", "maintenance", "module"
  featureId            String?     // ID of the related entity
  
  createdAt            DateTime    @default(now())
  updatedAt            DateTime    @updatedAt
  
  user                 User        @relation(fields: [userId], references: [id])
  plan                 SubscriptionPlan @relation(fields: [planId], references: [id])
  
  @@map("subscriptions")
}

model SubscriptionPlan {
  id            String      @id @default(cuid())
  name          String      // "Starter Hosting", "Gold Maintenance"
  description   String?
  type          String      // "hosting", "maintenance"
  
  price         Decimal     @db.Decimal(10, 2)
  billingType   BillingType
  currency      String      @default("USD")
  
  // Features stored as JSON
  features      Json
  
  isActive      Boolean     @default(true)
  sortOrder     Int         @default(0)
  
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  
  subscriptions Subscription[]
  
  @@map("subscription_plans")
}

// ============================================================
// BUILD & DEPLOYMENT
// ============================================================

model BuildJob {
  id           String      @id @default(cuid())
  projectId    String
  versionId    String?
  
  status       BuildStatus @default(QUEUED)
  
  // Ordered list of build steps with statuses
  steps        Json        @default("[]")
  
  logs         String?     @db.Text
  errorMessage String?
  
  startedAt    DateTime?
  completedAt  DateTime?
  
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt
  
  project      Project     @relation(fields: [projectId], references: [id])
  
  @@map("build_jobs")
}

model Deployment {
  id              String           @id @default(cuid())
  projectId       String
  buildJobId      String?
  
  status          DeploymentStatus @default(QUEUED)
  environment     String           @default("production")
  
  // Infrastructure details
  provider        String
  region          String
  serverIp        String?
  serverName      String?
  
  // URLs
  deploymentUrl   String?
  customDomain    String?
  
  // Resource usage
  resourcesJson   Json             @default("{}")
  
  logs            String?          @db.Text
  errorMessage    String?
  
  deployedAt      DateTime?
  lastHealthCheck DateTime?
  
  createdAt       DateTime         @default(now())
  updatedAt       DateTime         @updatedAt
  
  project         Project          @relation(fields: [projectId], references: [id])
  
  @@map("deployments")
}

// ============================================================
// DOMAINS
// ============================================================

model Domain {
  id             String       @id @default(cuid())
  userId         String
  projectId      String?
  
  domainName     String       @unique
  registrar      String?
  registrarId    String?
  
  status         DomainStatus @default(PENDING)
  
  // Pricing
  purchasePrice  Decimal?     @db.Decimal(10, 2)
  renewalPrice   Decimal?     @db.Decimal(10, 2)
  
  expiresAt      DateTime?
  autoRenew      Boolean      @default(true)
  
  // DNS configuration
  nameservers    String[]
  dnsRecords     Json         @default("[]")
  sslConfigured  Boolean      @default(false)
  
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt
  
  user           User         @relation(fields: [userId], references: [id])
  project        Project?     @relation(fields: [projectId], references: [id])
  
  @@map("domains")
}

// ============================================================
// LICENSES
// ============================================================

model License {
  id          String      @id @default(cuid())
  userId      String
  projectId   String
  
  type        LicenseType
  licenseKey  String      @unique @default(cuid())
  
  // Source code delivery
  sourceCodeUrl  String?
  deliveredAt    DateTime?
  
  expiresAt   DateTime?
  isActive    Boolean     @default(true)
  
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  
  user        User        @relation(fields: [userId], references: [id])
  project     Project     @relation(fields: [projectId], references: [id])
  
  @@map("licenses")
}

// ============================================================
// MAINTENANCE
// ============================================================

model MaintenanceSubscription {
  id          String          @id @default(cuid())
  projectId   String
  
  plan        MaintenancePlan
  
  isActive    Boolean         @default(true)
  startedAt   DateTime        @default(now())
  expiresAt   DateTime?
  
  // Last maintenance activities
  lastBackup  DateTime?
  lastSecurityScan DateTime?
  lastUpdate  DateTime?
  
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt
  
  project     Project         @relation(fields: [projectId], references: [id])
  
  @@map("maintenance_subscriptions")
}

// ============================================================
// SUPPORT
// ============================================================

model SupportTicket {
  id          String         @id @default(cuid())
  userId      String
  projectId   String?
  
  subject     String
  status      TicketStatus   @default(OPEN)
  priority    TicketPriority @default(MEDIUM)
  
  // First message / description
  description String         @db.Text
  
  assignedTo  String?
  
  resolvedAt  DateTime?
  closedAt    DateTime?
  
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt
  
  user        User           @relation(fields: [userId], references: [id])
  messages    TicketMessage[]
  
  @@map("support_tickets")
}

model TicketMessage {
  id          String       @id @default(cuid())
  ticketId    String
  senderId    String
  senderRole  UserRole
  
  content     String       @db.Text
  attachments String[]
  
  isInternal  Boolean      @default(false)
  
  createdAt   DateTime     @default(now())
  
  ticket      SupportTicket @relation(fields: [ticketId], references: [id], onDelete: Cascade)
  
  @@map("ticket_messages")
}

// ============================================================
// NOTIFICATIONS
// ============================================================

model Notification {
  id         String           @id @default(cuid())
  userId     String
  
  type       NotificationType
  title      String
  body       String
  
  actionUrl  String?
  
  isRead     Boolean          @default(false)
  readAt     DateTime?
  
  emailSent  Boolean          @default(false)
  emailSentAt DateTime?
  
  createdAt  DateTime         @default(now())
  
  user       User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("notifications")
}

// ============================================================
// API KEYS
// ============================================================

model ApiKey {
  id          String    @id @default(cuid())
  userId      String
  
  name        String
  keyHash     String    @unique
  keyPrefix   String
  
  scopes      String[]
  
  lastUsedAt  DateTime?
  expiresAt   DateTime?
  
  isActive    Boolean   @default(true)
  
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("api_keys")
}

// ============================================================
// FEATURE FLAGS
// ============================================================

model FeatureFlag {
  id          String   @id @default(cuid())
  key         String   @unique
  name        String
  description String?
  isEnabled   Boolean  @default(false)
  
  targetRoles String[]
  targetUserIds String[]
  
  updatedAt   DateTime @updatedAt
  
  @@map("feature_flags")
}

// ============================================================
// AUDIT & ACTIVITY LOGS
// ============================================================

model AuditLog {
  id         String   @id @default(cuid())
  
  actorId    String?
  actorRole  String?
  action     String
  resource   String
  resourceId String?
  
  before     Json?
  after      Json?
  
  ipAddress  String?
  userAgent  String?
  
  createdAt  DateTime @default(now())
  
  @@index([actorId])
  @@index([resource, resourceId])
  @@index([createdAt])
  @@map("audit_logs")
}

model ActivityLog {
  id          String   @id @default(cuid())
  userId      String
  
  action      String
  entityType  String?
  entityId    String?
  
  metadata    Json     @default("{}")
  
  createdAt   DateTime @default(now())
  
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@map("activity_logs")
}

// ============================================================
// ANALYTICS
// ============================================================

model AnalyticsEvent {
  id         String   @id @default(cuid())
  
  eventName  String
  userId     String?
  sessionId  String?
  
  properties Json     @default("{}")
  
  ipAddress  String?
  userAgent  String?
  referrer   String?
  
  createdAt  DateTime @default(now())
  
  @@index([eventName, createdAt])
  @@index([userId])
  @@map("analytics_events")
}
```

---

## 5. API Design & Conventions

### Base URL Structure

```
https://api.webmake.app/v1/
```

### Response Format

Every API response follows this format:

```json
// Success
{
  "success": true,
  "data": { ... }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "details": [
      { "field": "email", "message": "Must be a valid email" }
    ]
  }
}
```

---

## 6. Authentication & Authorization

### JWT Configuration

- **Access Token**: Short-lived (15 minutes), returned in response payload. Saved in-memory on the client (e.g. Zustand store).
- **Refresh Token**: Long-lived (30 days), set as an `HttpOnly` secure cookie. Saved in database hashed to allow revocation.

---

## 7. Module System & Marketplace

> **Full feature catalog:** See [docs/FEATURE_CATALOG.md](docs/FEATURE_CATALOG.md) for all 109 modules across 12 categories with business logic, APIs, and implementation specs. Source data: `packages/database/src/feature-catalog/`.

### Dependency Resolution Algorithm

```typescript
function resolveModuleDependencies(
  selectedModuleKeys: string[],
  allModules: Map<string, Module>
): { resolved: string[]; autoAdded: string[] } {
  const resolved = new Set<string>(selectedModuleKeys);
  const autoAdded = new Set<string>();
  const queue = [...selectedModuleKeys];
  
  while (queue.length > 0) {
    const currentKey = queue.shift()!;
    const module = allModules.get(currentKey);
    if (!module) throw new Error(`Module '${currentKey}' not found`);
    
    for (const depKey of module.dependencies) {
      if (!resolved.has(depKey)) {
        resolved.add(depKey);
        autoAdded.add(depKey);
        queue.push(depKey);
      }
    }
  }
  
  return {
    resolved: Array.from(resolved),
    autoAdded: Array.from(autoAdded),
  };
}
```

---

## 8. Pricing Engine

### Pricing Formula

```
TOTAL = MODULE_PRICES + TEMPLATE_PRICE + ASSEMBLY_FEE + HOSTING_PRICE + DOMAIN_PRICE + MAINTENANCE_PRICE + TAX - DISCOUNT
```

---

## 9. Build Engine

### 10-Step Build Pipeline

1. **VALIDATE**: Verify that all selected template and module IDs are active and their dependency tree is complete.
2. **PREPARE**: Provision a temporary build workspace directory on the worker server.
3. **RESOLVE DEPENDENCIES**: Order modules topologically so dependencies are built first.
4. **GENERATE BACKEND**: Assemble NestJS modules, migrations, environment templates, and config files.
5. **GENERATE FRONTEND**: Compile Next.js pages, custom styles, and route menus based on modules.
6. **GENERATE DATABASE**: Merge SQL migrations into a single schema file and create seed scripts.
7. **GENERATE DOCKER**: Build custom Dockerfiles and compose configuration for hosting.
8. **GENERATE DOCS**: Auto-generate OpenAPI/Swagger API documentation for the custom project.
9. **PACKAGE**: Package the project directory into a ZIP archive and upload it to Cloudflare R2 storage.
10. **NOTIFY**: Emit WebSocket/Email notifications to signal build completion to the client.

---

## 10. Deployment Engine

- **MVP Strategy**: Deploys via SSH to a secure, shared Hetzner VPS using Docker Compose. Nginx serves as the reverse proxy. Certbot provides free Let's Encrypt SSL.
- **Monitoring**: Checks live projects using a custom `/health` endpoint containing database and memory status.

---

## 11. Billing Engine

- **Payments**: Integrated with Stripe and Razorpay using webhooks for secure validation.
- **Invoices**: Rendered as PDFs using `pdf-lib` and uploaded to Cloudflare R2 on payment confirmation.

---

## 12. AI Recommendation Engine

- **Prompt Structure**: Parses user requirements and cross-references them against active templates and module manifests.
- **Model**: Utilizes Gemini 1.5 Flash (for lowest token cost) to output a structured JSON recommendation payload.

---

## 13. Domain & Hosting Engine

- **Domains**: Cloudflare Registrar and Namecheap API integration for automated purchase, DNS record creation, and validation.
- **Hosting Plans**: Starter (Shared, 512MB RAM), Business (Shared, 2GB RAM), Professional (Dedicated container).

---

## 14. Phased Development Roadmap

### Phase 1: Foundation (Weeks 1–4)
- **Week 1**: Monorepo structure setup, environment config, Docker dev container.
- **Week 2**: Authentication (JWT, Refresh tokens, email verification).
- **Week 3**: Customer Dashboard Shell and Layout.
- **Week 4**: Templates & Modules browsing and dependency checking.

### Phase 2: Core Commerce (Weeks 5–8)
- **Week 5**: Project configuration and builders.
- **Week 6**: Dynamic pricing engine and coupon validations.
- **Week 7**: Stripe/Razorpay integrations and webhooks.
- **Week 8**: Build job enqueuing and payment landing pages.

### Phase 3: Build Engine (Weeks 9–14)
- **Week 9–10**: Worker service setup (BullMQ) & workspace preparation.
- **Week 11–12**: NestJS/Next.js code merge and database generation.
- **Week 13–14**: Cloudflare R2 integration, zipping, and code delivery logs.

### Phase 4: Deployment Engine (Weeks 15–20)
- **Week 15–16**: Hetzner VPS SSH connections and automated setups.
- **Week 17–18**: Docker compose deployment, Nginx proxies, and DNS configuration.
- **Week 19–20**: Custom domain mappings and health check listeners.

### Phase 5: Business Features (Weeks 21–24)
- **Week 21**: Stripe subscription configurations for monthly hosting.
- **Week 22**: Auto backups (Restic/Rclone) and update hooks.
- **Week 23**: Rollbacks and version histories.
- **Week 24**: License key generation.

### Phase 6: AI & Analytics (Weeks 25–28)
- **Week 25–26**: Gemini integration for conversational module selection.
- **Week 27–28**: Admin analytics dashboards (MRR, churn, conversions).

---

## 15. Deployment Strategy & Infrastructure

- **Staging**: Deployed on Railway.app.
- **Production**: Distributed VPS clusters on Hetzner Cloud.
- **CDN**: Cloudflare Proxy (Free tier) with strict WAF configuration.

---

## 16. Monitoring & Observability

- **APM**: Sentry for error alerts.
- **Uptime**: Uptime Robot triggers for endpoints.
- **Metrics**: Prometheus & Grafana to scan system metrics at scale.

---

## 17. Backup & Disaster Recovery

- **DB Backups**: Daily dump compressed and copied to Cloudflare R2 (30-day retention).
- **RPO**: 24 hours.
- **RTO**: 4 hours.

---

## 18. Coding Standards & Conventions

- **Formatting**: Prettier + ESLint configuration.
- **Naming**: camelCase variables/functions, PascalCase components/classes, snake_case DB columns, kebab-case routes.
- **Error Handling**: Explicit `try/catch` on all async endpoints returning mapped error responses.
