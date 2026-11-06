# VORA WordPress Admin — Architecture & Authorization

## Status

- Target repository: `minhquanto82kt/VORA`
- Base branch: `main`
- Work branch: `feat/wordpress-admin-foundation`
- Scope: WordPress Admin/Staff login and operational console for Tours, Bookings, Customers, Payments, Support, Reports.
- This document records the first implementation design. It does not change the Supabase database or production configuration.

## 1. Findings from the current codebase

- The customer website is a React 19 + Vite + TypeScript SPA.
- `src/lib/supabase.ts` initializes the browser Supabase client with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- `src/context/AuthContext.tsx` uses Supabase Auth for customer login and reads `user.app_metadata.role`.
- `src/context/BookingContext.tsx` reads customer bookings with `user_id = auth.uid()`, creates bookings through `create_vora_booking`, and calls `simulate_vora_payment` for a demo payment flow.
- `src/App.tsx` contains customer routes only; no WordPress Admin or server API route is present.
- `package.json` has an Express dependency, but no Express entrypoint or start script. `vercel.json` rewrites requests to the SPA's `index.html`.
- The public schema has ten tables and RLS is enabled on all ten.
- Existing Staff/Admin RLS policies cover only `travel_support_requests`, using trusted `app_metadata.role` claims. They do not provide a complete admin console authorization model.
- The live Supabase migration history contains ten applied migrations, including the support workflow and tour catalog replacement.

## 2. Integration boundary

WordPress is a separate server-side application and must not be embedded in the Vite browser bundle.

Recommended request flow:

1. Admin/Staff signs in to WordPress.
2. WordPress capability checks authorize the requested operation.
3. A custom VORA WordPress plugin handles the request in PHP and verifies the WordPress REST nonce.
4. The plugin creates a short-lived HS256-signed request token and calls the dedicated Supabase Edge Function from the WordPress server only.
5. The Edge Function verifies issuer, audience, expiry, role and signature, then runs fixed allow-listed Supabase queries with the server-side service-role key.
6. The Edge Function returns only the overview counts required by the WordPress dashboard.
5. Supabase remains the only business-data source of truth; the React/Vercel customer website remains unchanged.

### Secret handling

- Store `VORA_ADMIN_SIGNING_SECRET` in the WordPress server configuration (prefer `wp-config.php` or server environment), never in plugin options or browser code.
- Store `VORA_ADMIN_SIGNING_SECRET` and `SUPABASE_SERVICE_ROLE_KEY` as Supabase Edge Function secrets. Never commit either value.
- The WordPress plugin must never receive or return the Supabase service-role key.
- The Edge Function uses the service-role key, which bypasses RLS. It must therefore independently verify the signed WordPress request and enforce a fixed action/table/column allowlist. RLS remains enabled for the public/customer application.
- Do not expose generic arbitrary-table query endpoints. The initial endpoint supports only the read-only `overview` action.
- The custom Edge Function verifies its own short-lived HS256 token; its Supabase gateway JWT verification must be configured consistently with that custom-auth design when deployed.

## 3. WordPress roles and capabilities

Use WordPress users as the Admin/Staff identity source. Customer accounts remain Supabase Auth users; they do not need WordPress accounts. Customer IDs in VORA tables continue to reference `auth.users.id`.

### Admin

The existing WordPress Administrator (or a dedicated VORA Admin role) receives all VORA capabilities:

- `vora_view_dashboard`
- `vora_manage_tours`
- `vora_view_bookings`, `vora_update_bookings`
- `vora_view_customers`, `vora_update_customers`
- `vora_view_payments`
- `vora_view_support`, `vora_manage_support`
- `vora_view_reports`
- `vora_view_audit_log`

### Staff

A dedicated `vora_staff` role receives least-privilege capabilities:

- `vora_view_dashboard`
- `vora_view_tours`
- `vora_view_bookings`, `vora_update_bookings`
- `vora_view_customers` (contact fields required for operations only)
- `vora_view_payments` (read-only, masked where possible)
- `vora_view_support`, `vora_manage_support`
- `vora_view_reports` (operational summaries only)

Staff must not manage tours, edit customer account identity, alter payment status, refund payments, delete records, manage WordPress users, or view audit logs unless explicitly granted later.

## 4. Entity CRUD matrix

| Supabase entity | Admin | Staff | Lifecycle rule |
|---|---|---|---|
| `tours` | C/R/U; archive instead of hard delete | R | `status`: draft, published, paused, archived |
| `bookings` | R/U allowed operational fields | R/U allowed operational fields | No hard delete; status transitions validated server-side |
| `booking_travelers` | R/U with audit | R only, minimum necessary PII | No delete through normal admin UI |
| `profiles` + Auth user email | R/U limited profile fields | R minimum contact fields | No changing Auth identity/email from the profile form |
| `payments` | R only | R only | No manual status mutation; refund/payment confirmation must come from verified provider workflow |
| `trip_documents` | C/R/U; soft-retire where possible | R; create only if specifically authorized | Link document to a valid booking; protect storage URLs |
| `support_requests` | R/U | R/U | Update status, priority, staff response |
| `travel_support_requests` | R/U | R/U | Existing Staff/Admin policy exists; validate status transitions |
| `guide_service_requests` | R/U | R/U | Operational status updates only |
| `csat_reviews` | R | R summary only | Immutable feedback; no edit/delete |
| Reports | R | R limited operational metrics | Read-only aggregate views/RPCs |

C = Create, R = Read, U = Update. Delete is intentionally excluded from transactional and customer-feedback records. Tour deletion is represented by `status = 'archived'`.

## 5. Booking and payment invariants

- The plugin may update operational `booking_status` only through an allow-listed transition service.
- The plugin must not set `payment_status = 'paid'` because an Admin opened a QR page or manually clicked a button.
- `payments` are read-only in the first Admin release.
- `simulate_vora_payment` is a demo-only flow. It is not a production payment-verification mechanism and must not be used by the Admin console.
- Refunds and payment confirmation require a separate verified payment-provider integration and immutable transaction/audit history.
- Preserve bookings, payments, travelers and reviews; do not hard-delete them.

## 6. Reports

Reports must be generated from Supabase data, not from hard-coded frontend values.

For scalable aggregates, add reviewed SQL views or narrowly scoped RPC functions in a later migration. Initial report candidates:

- Booking counts by status and created/departure date.
- Gross booking value by period, explicitly labelled as booking value rather than collected revenue.
- Payment counts and amounts grouped by provider/status; do not infer payment success from booking status.
- Tour popularity by booking count.
- Support volume, priority and resolution status.
- CSAT average and response count.

Staff reports should omit sensitive customer fields and payment metadata.

## 7. Audit and error handling

Every mutation made through the plugin should record:

- WordPress actor ID, username and role/capability.
- Action, entity, entity ID, timestamp.
- Changed fields and before/after values, excluding secrets and unnecessary PII.
- Request correlation ID and success/failure.

The audit log should be append-only for normal Admin/Staff users. A future migration should create a dedicated audit table with RLS enabled and no public policies; writes occur only through the trusted server integration.

Every endpoint must validate UUIDs, enum values, numeric ranges, required fields and foreign-key references. Return safe errors to the browser; keep raw Supabase errors in server logs with a correlation ID.

## 8. Delivery milestones

1. **Foundation (this branch):** record architecture, roles, CRUD matrix and security boundaries.
2. **Plugin shell (implemented in source):** standalone WordPress plugin, Admin/Staff capability registration, nonce-protected REST route and read-only overview dashboard.
3. **Edge Function (implemented in source):** short-lived signed request verification and a fixed allow-listed read-only overview query. This source is not deployed yet.
4. **Read operations:** implement fixed allow-listed list/detail routes for tours, bookings, customers, payments and support.
5. **Controlled mutations:** implement tour create/update/archive, booking operational status updates, and support workflows; add audit logging.
6. **Reports:** add reviewed SQL views/RPCs and role-filtered report pages.
7. **Verification:** PHP lint, WordPress role tests, unauthorized REST tests, Supabase integration tests, then install on a staging WordPress site.

## 9. Required deployment inputs

Before installing or enabling the plugin, confirm:

- WordPress staging/site URL and hosting access.
- Ability to install a custom plugin and edit server environment or `wp-config.php`.
- Permission to configure Supabase Edge Function secrets for the signing secret and Supabase service-role key (do not paste either into chat or commit them).
- Which WordPress users should receive the VORA Admin and VORA Staff roles.

## 10. Source added in this branch

- `wordpress-plugin/vora-admin-bridge/vora-admin-bridge.php`: WordPress plugin shell, Admin/Staff capabilities, nonce-protected overview endpoint and dashboard.
- `supabase/functions/vora-admin-api/index.ts`: signed-request verification and read-only counts for the allow-listed VORA data groups.
- `supabase/functions/vora-admin-api/deno.json`: Edge Function runtime import configuration.

The current source intentionally does not implement create/update/delete operations. Payment status and booking/payment deletion remain unavailable. The signing secret must be a high-entropy random value (at least 32 bytes); generate separate values for staging and production.

No production Supabase migration, RLS policy, data row, Vercel setting, or `main` branch file is changed by this foundation step. The Edge Function source is committed only; it has not been deployed or configured with secrets.
