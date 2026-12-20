# Pre-production Exclusion and Readiness Checklist

This checklist records development-only code, prototype data, and unfinished
production integrations found in the repository scan. It is not a blanket
instruction to delete every listed file: use the action in each row.

Line links refer to the repository snapshot scanned for this checklist. Recheck
them as files change. Generated files, dependencies, and the contents of
`.env.local` were not inspected.

## 1. Remove or disable before production

| Action | File and lines | Finding and next step |
| --- | --- | --- |
| Remove if unused | [`src/app/api/test-email/route.ts`](../src/app/api/test-email/route.ts#L1-L28) | This is a commented-out email test route with a hardcoded test recipient. It is not currently an active handler; delete the file rather than enabling it as a public endpoint. |
| Remove if unused | [`src/app/api/benchmark/route.ts`](../src/app/api/benchmark/route.ts#L1-L47) | This is a commented-out benchmark route that would return the signed-in user's profile fields. It is not currently active and the empty route module causes generated type-check errors. Delete it or replace it with an intentionally protected internal diagnostic. |
| Replace | [`src/app/(marketing)/page.tsx`](<../src/app/(marketing)/page.tsx#L14-L50>) | The root page still contains the default Next.js starter message and template/deployment/documentation links. Replace this content with the intended CubeGrab home page before launch. |
| Optional cleanup | [`next.config.ts`](../next.config.ts#L7) | `allowedDevOrigins` permits LAN development origins. It is dev-only and does not need to be removed for production to work, but remove it when LAN testing is no longer needed. |

## 2. Replace prototype content with real application data

Do not delete these screens wholesale. Replace their fixture values with data
from the production database/services and keep the UI.

| File and lines | Prototype content or behavior to replace |
| --- | --- |
| [`src/components/sections/tenant/browse-listings.tsx`](../src/components/sections/tenant/browse-listings.tsx#L41-L91) | Desktop filter controls only update local selection styling; the map control has no handler. Wire controls to real search/filter/map behavior. |
| [`src/components/sections/tenant/browse-listings.tsx`](../src/components/sections/tenant/browse-listings.tsx#L94-L285) | Desktop listing cards use repeated hardcoded sample properties, prices, locations, and external Google thumbnail URLs. Fetch persisted listings and use authorized listing images. |
| [`src/components/sections/tenant/mobilebrowselistingpage.tsx`](../src/components/sections/tenant/mobilebrowselistingpage.tsx#L14-L61) | Mobile location/filter/price/sort options are local component state; confirm they filter and sort actual results rather than only changing their selected state. |
| [`src/components/sections/tenant/mobilebrowselistingpage.tsx`](../src/components/sections/tenant/mobilebrowselistingpage.tsx#L299-L441) | Mobile recommended and featured cards use hardcoded sample properties and external thumbnails. Connect these sections to real persisted listings. |
| [`src/app/tenant/listing/[id]/page.tsx`](<../src/app/tenant/listing/[id]/page.tsx#L27-L48>) | The dynamic route accepts an ID but displays a fixed set of images, title, location, price, rating, and review count. Load the property identified by the route ID and handle missing listings. |
| [`src/components/sections/tenant/listing-details.tsx`](../src/components/sections/tenant/listing-details.tsx#L67-L110) | The description is Lorem ipsum and the owner card uses a sample owner's name/avatar. Load the actual listing description and owner profile. |
| [`src/components/sections/tenant/listing-details.tsx`](../src/components/sections/tenant/listing-details.tsx#L179-L195) | The map is a static image, and the rating section renders local sample reviews. Replace the map with the selected mapping/localization integration and persist/read real reviews. |
| [`src/components/sections/tenant/messagespage.tsx`](../src/components/sections/tenant/messagespage.tsx#L85-L300) | Conversations and messages are hardcoded sample data. Connect the screen to persisted conversations and messages. |
| [`src/components/sections/tenant/messagespage.tsx`](../src/components/sections/tenant/messagespage.tsx#L312-L318) | Social URLs point to placeholder `yourprofile` accounts. Load real owner links or omit links that are not configured. |
| [`src/components/sections/tenant/messagespage.tsx`](../src/components/sections/tenant/messagespage.tsx#L924-L931) | The send button has no message-send handler. Implement the authorized send flow and delivery/error states before exposing chat as a working feature. |
| [`src/providers/tenant-notifications-provider.tsx`](../src/providers/tenant-notifications-provider.tsx#L24-L104) | The provider initializes with mock notifications and clears them only in local state. Load and update notifications through the production notification service. |
| [`src/components/sections/tenant/tenantratingreviews.tsx`](../src/components/sections/tenant/tenantratingreviews.tsx#L16-L70) | Initial reviews, authors, dates, comments, and reaction counts are fixtures. Replace with persisted, verified reviews. |
| [`src/components/sections/tenant/tenantratingreviews.tsx`](../src/components/sections/tenant/tenantratingreviews.tsx#L140-L205) | New reviews and likes/dislikes update only React state. Persist them, enforce authorization, and prevent duplicate or manipulated reactions. |
| [`src/components/sections/tenant/tenant-overview.tsx`](../src/components/sections/tenant/tenant-overview.tsx#L19-L90) | Dashboard chart and recent-stay records are hardcoded sample values. Replace them with the signed-in tenant's real aggregates and bookings. |
| [`src/components/sections/tenant/tenant-overview.tsx`](../src/components/sections/tenant/tenant-overview.tsx#L223-L240) | Upcoming stays are forced to `null`; comments explicitly describe the missing backend connection. Query the real booking data. |
| [`src/components/sections/tenant/upcomingstay.tsx`](../src/components/sections/tenant/upcomingstay.tsx#L24-L100) | When given a truthy value, the card displays fixed property/date/guest/booking details rather than the supplied booking. Render the actual booking object. |
| [`src/components/sections/tenant/activebookingscard.tsx`](../src/components/sections/tenant/activebookingscard.tsx#L20-L105) | Active-booking details, dates, and payment are hardcoded. Render the actual booking object and payment state. |
| [`src/components/sections/tenant/mobilebookingspage.tsx`](../src/components/sections/tenant/mobilebookingspage.tsx#L101-L115) | The mobile bookings page always passes `null` and empty arrays, so it always shows empty states. Load the tenant's active and past bookings. |
| [`src/components/sections/tenant/tenant-profileoverview.tsx`](../src/components/sections/tenant/tenant-profileoverview.tsx#L31-L75) | The profile overview's recent bookings are sample records. Fetch records for the signed-in tenant. |
| [`src/components/sections/tenant/personal-infomationpage.tsx`](../src/components/sections/tenant/personal-infomationpage.tsx#L129-L151) | Profile booking/review/rating summary counts are fixed values. Calculate them from the signed-in user's persisted data. |
| [`src/components/sections/tenant/visibility-privacy.tsx`](../src/components/sections/tenant/visibility-privacy.tsx#L177-L189) | The privacy/access table contains sample people and access data. Load actual account/access records or show an empty state. |
| [`src/components/reusable/account-card.tsx`](../src/components/reusable/account-card.tsx#L112-L120) | The account switcher includes a fixed sample account. Populate it from real linked accounts or remove the sample option. |
| [`src/app/owner/identity-verification/page.tsx`](../src/app/owner/identity-verification/page.tsx#L58-L66) | The identity form builds a payload but its submit handler is still a TODO. Do not treat verification as active until server submission, provider callbacks, persistence, and listing-action gating are implemented. |
| [`src/components/marketing/contact/contact-simple-form.tsx`](../src/components/marketing/contact/contact-simple-form.tsx#L27-L78) | The contact form has a submit button but no submit handler/action in this component. Wire it to a monitored support endpoint or remove the form until it works. |
| [`src/components/auth/social-button.tsx`](../src/components/auth/social-button.tsx#L20-L25) and [`src/components/ui/social-auth-button.tsx`](../src/components/ui/social-auth-button.tsx#L45-L51) | OAuth failures are only logged to the browser console; implement user-visible error feedback before relying on these flows in production. |

## 3. Production configuration and assets

- **R2 CORS is configured outside this repository.** Before launch, remove
  `localhost` and LAN-development origins from the bucket policy; retain only
  the production site origins that actually serve the app.
- **External image allowlist:** [`next.config.ts`](../next.config.ts#L11-L16)
  allows Google thumbnail hosting, which the sample browse cards currently use.
  Replace those sample thumbnails with authorized CubeGrab media, then remove
  the external host rule if it is no longer needed. Do not remove it while
  active screens still depend on that host.
- **Environment:** [`.env.example`](../.env.example#L1-L28) contains placeholders,
  not deployable values. Set real Supabase and R2 values in the production
  secret manager. The local `.env.local` file is ignored by
  [`.gitignore`](../.gitignore#L33-L35); keep it untracked and do not copy its
  secrets into this document or source control. Its contents were not inspected.
- **Keep the profile-photo security flow:** [`src/lib/is-same-origin-request.ts`](../src/lib/is-same-origin-request.ts),
  [`src/app/api/profile-photo/finalize/route.ts`](../src/app/api/profile-photo/finalize/route.ts),
  and [`src/app/api/profile-photo/remove/route.ts`](../src/app/api/profile-photo/remove/route.ts)
  are application functionality, not development code. Keep the same-origin
  protection and configure production origins correctly.

## 4. Launch blockers already tracked in the roadmap

These are unfinished product/security work, not code to delete. Confirm
completion and verification before opening the corresponding features to users:

- [`progress-tracker.md`](progress-tracker.md#L13-L15): confirm Supabase
  production configuration, tracked schema migrations, and row-level security.
- [`progress-tracker.md`](progress-tracker.md#L17-L26): complete owner identity
  verification and image anti-scam verification, including persistence and
  review workflows.
- [`progress-tracker.md`](progress-tracker.md#L28-L32): connect listings/search
  to persisted data, build owner listing workflows, and replace the map
  placeholder.
- [`progress-tracker.md`](progress-tracker.md#L34-L43): implement booking and
  escrow lifecycle, payment webhooks, admin review, fraud triage, and dispute
  handling.
- [`progress-tracker.md`](progress-tracker.md#L45-L48): add integration/E2E
  coverage and complete authorization, storage, secret, monitoring, backup, and
  deployment checks.

## Scan notes

- The scan covered application routes, tenant/owner components, providers,
  API routes, environment templates, Next.js configuration, and the existing
  project roadmap.
- A `localhost` URL in development instructions or normal form-field
  placeholders is not itself production code to delete.
- The list distinguishes code that is inactive/test-only from UI that should
  remain but needs real data or a completed backend.
