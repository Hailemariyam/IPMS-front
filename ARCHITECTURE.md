# IPMS Frontend — Enterprise Architecture

Single-app foundation for the **Integrated Passenger Management System** (Ethio–Djibouti Railway).
Multi-portal layout (Admin, Passenger, Counter POS, Inspector) inside one TanStack Start app.
Easy to split into a Turborepo monorepo later when the team scales.

## Stack

| Concern       | Library                          |
| ------------- | -------------------------------- |
| Framework     | React 19 + TanStack Start (Vite) |
| Routing       | TanStack Router (file-based)     |
| Server state  | TanStack Query                   |
| Client state  | Zustand                          |
| Forms         | React Hook Form + Zod            |
| UI            | Tailwind CSS + shadcn/ui         |
| Icons         | lucide-react                     |
| Notifications | sonner (toasts)                  |

### To add when backend lands

- **AG Grid Enterprise** for finance/audit/passenger tables
- **Apache ECharts** for analytics dashboards
- **socket.io-client** for live boarding / seat / queue feeds
- **react-i18next** + `am` / `om` / `fr` locales
- **idb-keyval** + Service Worker for offline boarding/POS

## Folder layout

```
src/
  routes/                    file-based routing (TanStack Router)
    index.tsx                portal landing
    login.tsx
    _authenticated.tsx       auth guard (pathless layout)
    _authenticated/
      admin.tsx              dashboard layout (sidebar + header + outlet)
      admin/index.tsx        ops dashboard
      admin/finance.tsx      module pages
      admin/ticketing.tsx
      ...
      passenger.tsx          passenger portal
      counter.tsx            counter POS
      inspector.tsx          inspector app

  features/                  domain-driven feature modules
    finance/
      api/                   data access (swap mock for axios/fetch)
      hooks/                 TanStack Query hooks
      components/            feature-local UI
      types/

  components/
    layout/                  AppSidebar, AppHeader, page-parts
    rbac/                    <Can /> permission gate
    ui/                      shadcn primitives

  store/
    auth.ts                  Zustand auth (mock; replace with JWT)
    ui.ts                    sidebar, theme

  lib/
    permissions.ts           PERMISSIONS registry + ROLE_PERMISSIONS matrix
    admin-nav.ts             dynamic, RBAC-filtered admin sidebar
    utils.ts                 cn() etc.
```

## Demo logins

The login page exposes quick-login chips for every role. Try:

- `super_admin` — sees everything
- `finance_officer` — Finance, Analytics, Audit
- `ticketing_agent` — Ticketing, Passengers
- `station_operator` — Operations, Boarding
- `scheduling_officer` — Scheduling
- `customer_support`, `marketing_officer`, `content_manager`, `security_officer`, `executive`

The sidebar dynamically hides modules the role can't access.

## Patterns

### RBAC

```tsx
import { Can } from "@/components/rbac/Can";
import { PERMISSIONS } from "@/lib/permissions";

<Can permission={PERMISSIONS.FINANCE_REFUND_APPROVE}>
  <ApproveRefundButton />
</Can>;
```

Route-level checks go in `beforeLoad` of the relevant route file.

### Adding a new module

1. Add the permission to `src/lib/permissions.ts`.
2. Grant it to the right roles in `ROLE_PERMISSIONS`.
3. Add a nav entry to `src/lib/admin-nav.ts`.
4. Create `src/routes/_authenticated/admin/<slug>.tsx`.
5. Build the domain logic under `src/features/<slug>/`.

### Adding a backend

Replace `src/store/auth.ts` mock with real JWT + refresh, swap mock APIs in
`src/features/*/api/` for an axios wrapper, and add `src/websocket/socket.ts`
for the realtime layer.
