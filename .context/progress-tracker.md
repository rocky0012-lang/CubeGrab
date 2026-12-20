# Progress Tracker & Project Roadmap

Status key: `[x]` implemented in the repository; `[ ]` incomplete or not yet verified.

## Phase 1: Local Project Foundation & Workspace
- [x] Create core workspace context documents in `.context/`
- [x] Initialize the Next.js App Router project with TypeScript
- [x] Install and configure Tailwind CSS and shadcn/ui foundations

## Phase 2: Database Layer & Supabase Integration — Current
- [x] Add Supabase browser/server clients and cookie-backed session refresh
- [x] Implement tenant/owner sign-up, sign-in, OAuth callback, and application role checks
- [ ] Confirm Supabase project configuration and development environment setup
- [ ] Define and apply tracked database migrations for users, tenant profiles, properties, and property images
- [ ] Add and verify row-level security policies for tenant/owner data access

## Phase 3: Landlord Identity Verification
- [x] Build the initial ID number, front/back document capture, and selfie capture UI
- [ ] Configure Smile ID sandbox credentials and provider settings
- [ ] Implement server-side verification request and callback handling
- [ ] Persist verification outcomes and gate owner listing actions on verified status

## Phase 4: Anti-Scam Image Verification
- [ ] Configure Google Cloud Vision API credentials
- [ ] Implement server-side Web Detection, OCR, and Safe Search checks
- [ ] Connect image uploads to verification, loading states, and a review/flag workflow

## Phase 5: Tenant & Owner Product UX
- [x] Build responsive tenant browse and listing-detail UI using sample listing data
- [ ] Connect search, filters, and listing details to persisted property data
- [ ] Build the owner property inventory and create/edit listing workflows
- [ ] Replace the map placeholder with an interactive map and localization features

## Phase 6: Booking & Escrow Payments
- [ ] Define the booking lifecycle and persisted booking records
- [ ] Integrate a selected payment provider in a sandbox, including server-side webhooks
- [ ] Implement escrow transaction tracking, release/refund handling, and idempotency checks
- [ ] Test payment failures, cancellations, disputes, and transaction audit history

## Phase 7: Admin Review & Trust Operations
- [ ] Build role-protected admin review queues for owner identity and property documents
- [ ] Add fraud-flag triage and human review workflows for suspicious listings
- [ ] Add dispute handling and auditable admin actions

## Phase 8: Quality, Security & Launch
- [ ] Add integration and end-to-end tests for authentication, listings, verification, and bookings
- [ ] Audit authorization, row-level security, storage access, and server-side secret handling
- [ ] Configure production environments, monitoring, backups, and deployment checks
