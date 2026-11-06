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
4. The plugin calls Supabase REST/Auth Admin APIs from the WordPress server only.
5. Supabase remains the only business-data source of truth; the React/Vercel customer website remains unchanged.

### Secret handling

- Store the Supabase service-role/secret key only in the WordPress server environment or a constant defined in `wp-config.php`.
- Never store it in plugin options, Git, browser JavaScript, HTML, REST responses, or Vite `VITE_*` variables.
- The plugin must never return the key to the browser.
- The service-role key bypasses RLS. Therefore every plugin REST route must enforce WordPress capabilities server-side before calling Supabase. RLS remains enabled for the public/customer application.
- Do not expose generic arbitrary-table query endpoints. Use fixed, allow-listed routes and columns.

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
2. **Plugin shell:** create a standalone WordPress plugin with settings validation, role/capability registration, nonce-protected REST routes and a read-only dashboard.
3. **Read operations:** implement fixed allow-listed list/detail routes for tours, bookings, customers, payments and support.
4. **Controlled mutations:** implement tour create/update/archive, booking operational status updates, and support workflows; add audit logging.
5. **Reports:** add reviewed SQL views/RPCs and role-filtered report pages.
6. **Verification:** PHP lint, WordPress role tests, unauthorized REST tests, Supabase integration tests, then install on a staging WordPress site.

## 9. Required deployment inputs

Before installing or enabling the plugin, confirm:

- WordPress staging/site URL and hosting access.
- Ability to install a custom plugin and edit server environment or `wp-config.php`.
- Permission to configure Supabase Edge Function secrets for the HMAC signing secret and Supabase service-role key (do not paste either into chat or commit them).
- Which WordPress users should receive the VORA Admin and VORA Staff roles.

No production Supabase migration, RLS policy, data row, Vercel setting, or `main` branch file is changed by this foundation step.
