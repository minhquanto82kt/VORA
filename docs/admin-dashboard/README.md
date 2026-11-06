# VORA React Admin Dashboard

Admin UI is mounted at `/admin` in the existing React/Vite SPA. It uses the existing Supabase Auth session and trusts only `user.app_metadata.role` values `admin` and `staff`.

## Role model

| Resource | Admin | Staff |
|---|---|---|
| Tours | Create, read, update, archive | Read |
| Bookings | Read, update allowed booking status | Read, update allowed booking status |
| Customers/profiles | Read | Read |
| Payments | Read only | Read only |
| Support requests | Read, update status/priority/response | Read, update status/priority/response |
| Travel support | Read, update status/response | Read, update status/response |
| Guide service requests | Read, update status | Read, update status |
| CSAT reviews | Read | Read |
| Reports | Read aggregates | Read aggregates |

Orders/bookings, customers, payments and reviews are never hard-deleted by the dashboard. Tour deletion is implemented as `status = 'archived'`. Payment records and booking payment status cannot be edited from the Admin UI.

## Supabase requirements

Apply `supabase/migrations/202611060001_admin_dashboard_rls.sql` before using the Admin data pages. The migration adds role-scoped SELECT policies, Admin-only tour management, narrowly scoped SECURITY DEFINER RPCs for operational status updates, and indexes for related booking lookups. It does not change payment rows or grant access to the service-role key.

The booking RPC validates allowed transitions and prevents a booking from moving to `completed` unless its payment status is already `paid`. Payment status remains owned by the payment verification flow.

Assign roles through a trusted server-side Supabase Admin API or dashboard workflow that writes `app_metadata.role`. Never put a service-role key in the browser or let users set their own role through user-editable metadata.

Example server-side role values:
- `app_metadata.role = "admin"`
- `app_metadata.role = "staff"`

Existing sessions may need to sign out and sign in again after role assignment so the JWT contains the new app metadata.

## Data and reporting limits

The dashboard reads live rows from Supabase. Lists are capped (500 bookings, customers, and payments; 300 tours and support requests per source) to avoid unbounded browser reads. The reports page is an operational snapshot of those loaded records, not an accounting reconciliation report.

## Verification checklist

1. Apply the migration in a reviewed Supabase environment.
2. Assign a test account `app_metadata.role = "admin"`; sign in at `/admin`.
3. Confirm Admin can create/update/archive a tour; confirm public tour catalog still shows only published tours.
4. Assign a second test account `app_metadata.role = "staff"`; confirm it cannot create/edit/archive tours.
5. Confirm both roles can read bookings/payments/customers and update only supported booking/support statuses.
6. Confirm a non-admin customer cannot read other customers' data or call privileged RPCs.
7. Confirm a booking with unpaid payment cannot transition to `completed`.
8. Confirm the payment screen has no mutation action.
9. Run `npm run lint` and `npm run build`, then verify the Vercel Preview deployment.
