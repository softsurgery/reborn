# Reborn web

Backoffice for Reborn (`reborn-back-office`). Operators manage users, roles, permissions, system reports, resources, configurations, reference data, logs, and jobs. It is a Next.js **pages router** app. Shared UI and data access come from `@softsurgery/*`. The monorepo itself is described in the [root README](../../README.md) (see also [Project Conventions](docs/project-conventions.md)).

## Run

From the repository root:

```sh
pnpm install
cp apps/web/.env.example apps/web/.env
pnpm dev:web
```

`pnpm dev:web` starts Next on port **3000**. The dev origin configured in `next.config.ts` is `app-dev.reborngig.live.com`.

| Variable                                                   | Role                                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------- |
| `PORT`                                                     | Dev/start port (default `3000`)                                  |
| `NEXT_PUBLIC_BASE_URL`                                     | API base used in the browser                                     |
| `BASE_URL`                                                 | API base used on the server (NextAuth's `authorize`)             |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_DEBUG`        | NextAuth session and debug logging                               |
| `GITHUB_ID`, `GITHUB_SECRET`, `GITHUB_CALLBACK_URL`        | GitHub OAuth provider                                            |
| `GOOGLE_ID`, `GOOGLE_SECRET`                               | Google OAuth provider                                            |
| `GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`   | Google Maps integration                                          |

## Shell

`pages/_app.tsx` wraps every page:

```text
SessionProvider
  AuthTokenSync          # copies the NextAuth access token into useAuthPersistStore
  QueryClientProvider
    ApiProvider          # @softsurgery/contexts, provides api client
      ThemeProvider      # @softsurgery/contexts, class strategy, default light
        AppProvider      # { appType: "admin", api }
          Application
```

`Application` treats `/auth` as public. Any other route redirects to `/auth` until `useSession()` has a session, and an authenticated visit to `/auth` redirects home. Signed-in pages render inside `Layout` (sidebar, header). `AppProviders` (`src/providers/AppProviders.tsx`) holds breadcrumb, page intro, and footer content that feature screens set on mount and clear on unmount.

`src/lib/api.ts` calls `createApiClient` from `api-client`. The browser uses `NEXT_PUBLIC_BASE_URL`; the server uses `BASE_URL`. `onUnauthorized` signs out through NextAuth and returns to `/auth`. Feature code imports `api` and calls a resource (`api.admin.*`, `api.auth`, `api.upload`, etc.).

NextAuth lives at `pages/api/auth/[...nextauth].ts`. Credentials sign-in goes through the API, while GitHub and Google are configured as NextAuth OAuth providers.

## Routes

Pages are thin. They render a feature component or a `*Portal`.

| Path                                       | Screen                                                              |
| ------------------------------------------ | ------------------------------------------------------------------- |
| `/auth`                                    | Sign-in (`error`, `pending`, `still-pending`)                       |
| `/dashboard`                               | Dashboard                                                           |
| `/profile`                                 | Current user profile                                                |
| `/notifications`                           | Notifications                                                       |
| `/user-management/users`                   | User table (`create`, `[id]`, `edit/[id]`)                          |
| `/user-management/roles`                   | Roles and permissions                                               |
| `/user-management/permissions`             | Permissions                                                         |
| `/system-reports/feedbacks`                | Feedback reports                                                    |
| `/system-reports/bugs`                     | Bug reports                                                         |
| `/system-reports/deviceInfos`              | Device info reports                                                 |
| `/content-management/resources`            | Resources                                                           |
| `/content-management/configurations`       | Configuration namespaces                                            |
| `/content-management/reference-types`      | Reference type tree                                                 |
| `/content-management/reference-parameters` | Reference parameters                                                |
| `/audit-monitoring/logger`                 | Request logs                                                        |
| `/audit-monitoring/dev-logger`             | Developer logs                                                      |
| `/services-management/jobs`                | Jobs (`create`, `[id]`, `edit/[id]`, `[id]/workflow`)               |

The sidebar in `components/layout/AppSidebar.tsx` mirrors this navigation map.

## Screen pattern

A management screen typically has four pieces:

1. **Query.** `useQuery` / `useMutation` from TanStack Query. The query key includes the table state, and the query function calls an `api-client` / `src/api` resource with pagination, sorting, search, filters, and joins.
2. **Table.** `DataTable` from `@softsurgery/datatable-builder` receives a `DataTableConfig`: names, pagination setters, sort, search, column filters, and callbacks for create, inspect, update, and delete. Column definitions live in a `columns.tsx` next to the screen.
3. **Form structure.** Create and update sheets/pages call a form-structure hook returning a `FormStructure` bound to a Zustand store, rendered by `FormBuilder` from `@softsurgery/form-builder`. Zod schemas in `src/types/validations` validate the DTO before mutations run.
4. **Chrome.** `useBreadcrumb` and `useIntro` from `@softsurgery/contexts` set the header and page title for the lifetime of the screen.

## Layout of `src/`

```text
src/
├── pages/            # routes only
├── components/
│   ├── layout/       # sidebar, header, footer, page shell
│   ├── auth/
│   ├── administrative-tools/   # user-management, system-reports
│   ├── audit-monitoring/       # logger, notifications
│   ├── content-management/     # resources, configuration, reference-types, uploads
│   ├── services-management/    # jobs
│   ├── profile/
│   ├── dashboard/
│   └── shared/
├── providers/        # AppProviders (breadcrumb, intro, footer, UI contexts)
├── hooks/
│   ├── content/      # React Query wrappers around api resources
│   └── stores/       # Zustand drafts for forms
├── api/              # resource wrappers
├── lib/api.ts        # createApiClient
└── types/            # DTOs and Zod validation schemas
```

Copy and chrome strings go through `next-i18next` (`appWithTranslation` in `_app.tsx`) with shared locales in `i18n`.

## Adding a management screen

1. Add a page under `src/pages` that renders a portal or feature component.
2. Add the route to `AppSidebar`.
3. Define columns and a `DataTableConfig` fed by `useQuery` on the matching `api.admin.*` / `src/api` resource.
4. If the screen edits data, add a `use*FormStructure` hook and a Zustand store. Pass the structure to `FormBuilder`.
5. Validate with a Zod schema, then `useMutation` and invalidate the list query.
