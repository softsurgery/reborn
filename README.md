# Reborn

Monorepo for the Reborn web backoffice, landing site, mobile app, and API. The platform covers job management, tasks, finance, storage folders, system reports, chat, notifications, and an admin surface for users, roles, permissions, and reference data.

Clients talk to one NestJS API. Shared libraries from [softsurgery-abstractions](https://github.com/softsurgery/softsurgery-abstractions) live under `packages/softsurgery-abstractions/` (git submodule). Reborn-owned workspace packages `packages/api-client` and `packages/i18n` sit alongside that submodule. Inside the submodule, `nsa-*` holds Nest abstractions and `@softsurgery/*` holds UI and HTTP abstractions for web and mobile.

| App            | Package              | What it is                        | README                                       |
| -------------- | -------------------- | --------------------------------- | -------------------------------------------- |
| `apps/web`     | `reborn-back-office` | Next.js pages-router backoffice   | [apps/web/README.md](apps/web/README.md)     |
| `apps/landing` | `reborn-landing`     | Next.js app-router marketing site | —                                            |
| `apps/mobile`  | `reborn-mobile-app`  | Expo Router client                | [apps/mobile/README.md](apps/mobile/README.md) |
| `apps/api`     | `reborn-api`         | NestJS + TypeORM + MySQL          | [apps/api/README.md](apps/api/README.md)     |

```text
/
├── apps/
│   ├── web/          # backoffice: pages and management portals
│   ├── landing/      # marketing pages and CMS-backed content
│   ├── mobile/       # Expo Router screens, resource modules, React Query hooks
│   └── api/
│       └── src/
│           ├── modules/    # finance, job-management, storage-folders, system-reports, tasks, users
│           ├── routers/    # /  /admin  /public  /callback  /test
│           └── seeders/
├── packages/
│   ├── api-client/   # typed API client + React Query hooks (reborn)
│   ├── i18n/         # shared translation resources (reborn)
│   └── softsurgery-abstractions/   # git submodule (@softsurgery/*, nsa-*)
├── scripts/
├── package.json
└── pnpm-workspace.yaml
```

## Clone

`packages/softsurgery-abstractions/` is a submodule. Clone with submodules, or init them after a plain clone:

```sh
git clone --recurse-submodules <repo-url>
# or
git submodule update --init --recursive
```

Edit shared packages in [softsurgery-abstractions](https://github.com/softsurgery/softsurgery-abstractions) (or inside `packages/softsurgery-abstractions/`). Reborn pins a submodule commit; bump it when you want apps to pick up a new abstractions revision:

```sh
cd packages/softsurgery-abstractions && git pull origin main && cd ../..
git add packages/softsurgery-abstractions && git commit -m "chore: bump softsurgery-abstractions"
```

## Package manager

The workspace uses **pnpm** with Turbo. Abstractions (`@softsurgery/*`, `nsa-*`) live under `packages/softsurgery-abstractions/`; host-only packages are `packages/api-client` and `packages/i18n`. App dependencies on abstractions use `workspace:*`. Install from the repository root:

```sh
pnpm install
```

Do not use npm or Yarn. The root `packageManager` field pins `pnpm@11.25.0`. Node 22 or newer is required (`engines.node` is `>=22`).

## Scripts

`pnpm dev` runs the `dev` script of every app under `apps/` (`--filter=./apps/*`). Prefer a filtered script when you only need one surface:

```sh
pnpm dev:web              # Next.js backoffice (apps/web)
pnpm dev:landing          # Next.js landing site (apps/landing)
pnpm dev:mobile           # Expo dev client (apps/mobile)
pnpm dev:api              # Nest watch mode (apps/api)
pnpm build                # build all apps and packages
pnpm lint                 # format and lint all workspaces
pnpm format               # format TypeScript and Markdown files with Prettier
pnpm check-types          # syncs shared dependencies, then checks types
pnpm check:shared-deps    # validates and syncs shared workspace dependency ranges
pnpm check:expo           # validates Expo SDK and peer dependency alignment
pnpm clean                # clean build artifacts and node_modules
```

Copy each app's `.env.example` to `.env` before running it.

## How a request moves

```text
Web (NextAuth session)   ── createApiClient ──┐
Landing (server fetch)   ── createApiClient ──┼──► NestJS  prefix /api
Mobile (Expo React Query)── createApiClient ──┘         │
                                    ┌───────────────────┼────────────────────┐
                                    ▼                   ▼                    ▼
                                 /admin                 /                /public
                           users, roles, logs    product controllers    open reads
                                    │                   │
                                    ▼                   ▼
                               AuthGuard (@Public skips)
                                    │
                                    ▼
                          Controller  →  Service  →  Repository  →  MySQL
```

HTTP controllers are mounted by `RouterModule.forRoot()` when `HTTP_ENABLE=true`. The global prefix comes from `API_PREFIX` (default `api`), so a list call looks like `GET /api/admin/...` or `GET /api/jobs/...`.

| Prefix      | Role                                                                |
| ----------- | ------------------------------------------------------------------- |
| `/`         | Authenticated product API: jobs, tasks, finance, storage, chat      |
| `/admin`    | Users, roles, permissions, logs                                     |
| `/public`   | Unauthenticated reads                                               |
| `/callback` | External callbacks                                                  |
| `/test`     | Test routes                                                         |

`AuthGuard` is registered as `APP_GUARD` from `AuthModule`. It verifies the bearer JWT and attaches the payload to the request. Handlers marked `@Public()` skip that check. A failed call returns 401; the web and mobile clients retry once against `/auth/refresh-token` or `/client-auth/refresh-token`.

Validation is global: `ValidationPipe` whitelists and transforms DTO bodies. `ClassSerializerInterceptor` applies `@Expose()` on the way out, which is how `ResponseDtoHelper` renames audit fields.

Socket.IO is a second entry, not a REST prefix. Socket connections are managed through `@softsurgery/lib` (`getSocket`, `disconnectSocket`), authenticated with the same access token across web and mobile:

| Namespace         | Gateway                | Used for                                                                 |
| ----------------- | ---------------------- | ------------------------------------------------------------------------ |
| `/chat`           | `ChatGateway`          | messages, typing indicators, conversation updates                        |
| `/notifications`  | `NotificationGateway`  | live alerts after `@Notify` and `@BatchNotify`                           |
| `/presence`       | `UserPresenceGateway`  | real-time client presence tracking, heartbeats, and device active status |
| `/admin/presence` | `AdminPresenceGateway` | administrative real-time presence monitoring across connected users      |

## Persistence conventions

Every persisted row shares audit columns through `EntityHelper`: `createdAt`, `updatedAt`, soft-delete `deletedAt`, and a `restrictDelete` flag. Response DTOs mirror those fields with `ResponseDtoHelper`.

Writes that must be atomic use `@Transactional()` from `@nestjs-cls/transactional`. `ClsModule` is installed in `AppModule` with the TypeORM adapter. Repositories resolve `txHost.tx.getRepository(...)` when a transaction is active and fall back to the injected repository otherwise. A service method and the repositories it calls therefore share one transaction without passing a `QueryRunner` around.

When `DATABASE_SYNCHRONIZE` is false, `MigrationService` applies SQL from the API assets folder after listen. Triggers are a separate bootstrap step: `TriggerSynchronizer` drops and recreates every registered `AbstractTrigger`.

## Backend abstractions

New API features sit on these bases. Controllers stay thin: they validate a DTO, call a service, and return a response DTO.

### Repository and CRUD service

`DatabaseAbstractRepository<T>` (`packages/softsurgery-abstractions/nsa-database/src/repositories/database.repository.ts`) is the persistence port. A concrete repository only supplies the TypeORM `Repository<T>` and the optional transaction host. The base class implements find, save, upsert, soft delete, restore, bulk delete, query-builder access, and relation discovery.

`AbstractCrudService<T>` sits on that repository. It turns an `IQueryObject` into TypeORM find options, then exposes `findOneById`, `findAll`, `findAllPaginated`, `save`, `update`, and `delete`. Pagination returns `PageDto` plus `PageMetaDto`.

```text
Controller
  -> Service extends AbstractCrudService<Entity>
       -> Repository extends DatabaseAbstractRepository<Entity>
            -> TypeORM Repository (request transaction, or the default one)
```

### Query string builder

List endpoints accept one query shape (`page`, `limit`, `sort`, `filter`, `select`, `join`, `search`). `QueryBuilder` compiles that string into TypeORM `FindManyOptions`. Filters use lookup tokens separated by `||`, conditions by `;`, and values by `,`:

| Token                     | Meaning          |
| ------------------------- | ---------------- |
| `$eq`                     | equality         |
| `$cont`                   | contains         |
| `$starts` / `$ends`       | prefix / suffix  |
| `$gt` `$gte` `$lt` `$lte` | comparisons      |
| `$in` / `$between`        | lists and ranges |
| `$isnull`                 | null check       |
| `$or`                     | disjunction      |
| `!`                       | negation         |

`join` becomes relations (`relation.nested`), `sort` becomes `order`, and `search` scans string columns on the entity metadata. The web data table and the mobile list hooks send this same language. A column filter in `@softsurgery/datatable-builder` is already a `filter` fragment the API can compile.

### Versioned rows

`DatabaseVersioningAbstractRepository<T>` is the same port for entities whose primary key is `(id, version)` and that carry an `isLatest` flag. Reads by id return the latest row. `findOneByVersion`, `findAllVersions`, and latest-only counts keep history in the same table. Ordinary entities stay on `DatabaseAbstractRepository`.

### Users as a single table hierarchy

Accounts are one MySQL table with a discriminator column. `AbstractUserEntity` is the TypeORM parent (`@TableInheritance` on `users.type`). It owns identity and the relations every account needs: role, password, email, username, sessions, devices, notifications, and logs.

`UserEntity` is the concrete child (`@ChildEntity`). Another account kind is a new `@ChildEntity` on the same table, not a second users table.

`AbstractUserService` is the matching service base. `UserService` extends it. The base hashes passwords on save and resolves users by id, email, or username. Role and permission rows (`RoleEntity`, `PermissionEntity`, `RolePermissionEntity`) hang off the same user model. Devices and multi-device connection sessions are tracked via `UserDeviceEntity` and `UserConnectionHistoryEntity`.

### Dynamic runtime bindings and lazy module resolution

Shared Nest packages (`@softsurgery/nsa-um`, `@softsurgery/nsa-auth`, `@softsurgery/nsa-chat`, `@softsurgery/nsa-sessions`, etc.) define generic interfaces, abstract services, and injection tokens (`USER_SERVICE`, `USER_REPOSITORY`, `USER_ENTITY`, `USER_DTO`) without statically importing concrete implementations from `apps/api`.

At bootstrap (`apps/api/src/bind-app-values.ts`), concrete classes, DTOs, and enums are registered synchronously:

- `createBindingSlot<T>(initial)` (`@softsurgery/nsa-helpers`) provides typed, encapsulated getter/setter slots for registry state.
- `createLazyModuleRefProxy<T>(resolve)` wraps dependencies in a lazy ES6 Proxy that resolves on first property access and rebinds functions to the underlying concrete instance.
- `resolveBoundProvider(moduleRef, getter)` wires these utilities into Nest provider factories.

### File storage as a strategy

`StorageService` (`nsa-storage`) is abstract. Callers inject that class. `storageProvider` reads `s3.driver` (`STORAGE_DRIVER`: `local` or `s3`) and constructs either `LocalStorageService` or `S3StorageService` (AWS SDK). Both implement `store`, `loadResource`, `duplicate`, and `delete`. Metadata for every file is a `StorageEntity` row, independent of where the bytes sit.

### Workflows

Status changes that have legal and illegal transitions go through `AbstractWorkflowService<Status, Event>` (`@softsurgery/nsa-workflows`), which wraps an [XState](https://xstate.js.org/) machine (`canTransition`, `transition`, `getNextSteps`, `isUpdatable`).

### Database triggers

MySQL triggers are application code, synchronized on bootstrap. `AbstractTrigger` implements the `DatabaseTrigger` contract. `TriggerRegistry` collects triggers, and `TriggerSynchronizer` drops and recreates them on `OnApplicationBootstrap`.

### Notifications

`@Notify` and `@BatchNotify` set metadata. `NotificationInterceptor` reads that metadata after the handler finishes, then `NotificationGateway` writes a `NotificationEntity` and emits it on `/notifications`. Controllers must use `@UseInterceptors(NotificationInterceptor)` for the decorators to take effect.

### Reference data and configuration

Lookup lists are data, not TypeScript enums. `RefTypeEntity` is a tree (`parent` / `children`), and `RefParamEntity` is a value under a type with an optional JSON `extras` blob. Runtime settings use `ConfigurationNamespaceEntity` and `ConfigurationParamEntity`.

### Templates and content pages

`ContentPageEntity` in `@softsurgery/nsa-content` stores HTML by slug and locale. Email and document layouts live in `@softsurgery/nsa-templates` (`TemplateEntity`, `TemplateStyleEntity`).

## Frontend abstractions

`packages/` is the shared layer. Nest code imports `@softsurgery/nsa-*`. Web and landing import the React packages. Mobile imports the React Native twins plus `@softsurgery/hooks` and `@softsurgery/lib`. Feature code in an app should call these packages instead of reimplementing a table, a form, or an Axios instance.

| Package                                                                                                        | What it abstracts                                                                              |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `@softsurgery/nsa-database`                                                                                    | Repository, CRUD service, query builder, migrations, triggers                                  |
| `@softsurgery/nsa-um`                                                                                          | User table hierarchy, roles, permissions                                                       |
| `@softsurgery/nsa-auth`                                                                                        | JWT guard, sign-in, devices                                                                    |
| `@softsurgery/nsa-storage`                                                                                     | Local and S3 file storage                                                                      |
| `@softsurgery/nsa-chat`, `@softsurgery/nsa-sessions`, `@softsurgery/nsa-notifications`, `@softsurgery/nsa-socket` | Conversations, sessions, live alerts, Socket.IO gateway interfaces                          |
| `@softsurgery/nsa-content`, `@softsurgery/nsa-templates`, `@softsurgery/nsa-configurations`, `@softsurgery/nsa-reference-types` | CMS pages, layouts, settings, lookup trees                                     |
| `@softsurgery/nsa-workflows`, `@softsurgery/nsa-mail`, `@softsurgery/nsa-logger`, `@softsurgery/nsa-sentry`, `@softsurgery/nsa-helpers` | Status machines, mail, request logs, error reporting, shared helpers and runtime binding slots |
| `api-client`                                                                                                   | Resource tree, React Query hooks, and types wrapping `createAxios` with auth store defaults    |
| `@softsurgery/form-builder`                                                                                    | Declarative web forms                                                                          |
| `@softsurgery/mobile-form-builder`                                                                             | The same form model for React Native                                                           |
| `@softsurgery/datatable-builder`                                                                               | Server-driven admin tables                                                                     |
| `@softsurgery/ui` / `@softsurgery/components`                                                                  | Web primitives (Radix, editor, toasts) and composites                                          |
| `@softsurgery/mobile-ui` / `@softsurgery/mobile-components`                                                    | Native primitives and composites                                                               |
| `@softsurgery/mobile-monitor`                                                                                  | Floating CPU, GPU, and memory monitor overlay                                                  |
| `@softsurgery/chat-materials`, `@softsurgery/map-materials`, `@softsurgery/notification-materials`               | Shared chat, map, and notification UI/helpers for web and mobile                               |
| `@softsurgery/storage-consumer`                                                                                | Shared upload and media-storage hooks, resource creators, and utilities                        |
| `@softsurgery/um`                                                                                              | Shared user identification helpers and user hooks                                              |
| `@softsurgery/template`                                                                                        | Template list, editor, and preview for the backoffice                                          |
| `@softsurgery/hooks` / `@softsurgery/mobile-hooks`                                                             | Persisted auth, version, and preference stores, configuration, device, and presence hooks      |
| `@softsurgery/contexts`                                                                                        | Breadcrumb, intro, footer, theme, and `AppProvider`                                            |
| `@softsurgery/lib` / `@softsurgery/mobile-lib`                                                                 | `cn`, `createAxios` (`@softsurgery/lib/axios`), socket management, query/device/semver helpers |
| `i18n`                                                                                                         | Shared `en` / `fr` translations                                                                |
| `@repo/eslint-config`, `@repo/typescript-config`                                                               | Tooling                                                                                        |

### API client

`createApiClient({ baseURL, auth })` wraps `createAxios` (`@softsurgery/lib/axios`) and returns `{ http, ...createResources(http) }`. The request interceptor attaches the bearer token, `x-timezone`, and `x-custom-lang` headers; a 401 retries once against `/auth/refresh-token` or `/client-auth/refresh-token`, then calls `logout`.

Web (`apps/web/src/lib/api.ts`), landing (`apps/landing/src/lib/api.ts`), and mobile (`apps/mobile/lib/api.ts`) all use `api-client`.

### Form builder

Screens assemble forms declaratively via a `FormStructure` (`fieldsets[]` → `rows[]` → `fields[]`), rendered by `FormBuilder` (`@softsurgery/form-builder`) on web and `@softsurgery/mobile-form-builder` on mobile, with field values bound to a Zustand store and validated with Zod schemas before mutations run.

### Data table

Admin lists pass a `DataTableConfig` into `@softsurgery/datatable-builder` with `useDataTableState(tableId)` for persisted pagination, sort, search, and column filters that compile into `QueryBuilder` query strings.

### App shell context

`AppProvider` (`@softsurgery/contexts`) receives `{ appType, api }`. The backoffice sets `appType: "admin"`. `ThemeProvider` handles theme state on web and landing (`class` on `<html>`, default `light`), while mobile reads the theme from `usePreferencePersistStore` in `@softsurgery/hooks`.

## Further reading

- [API](apps/api/README.md)
- [Web backoffice](apps/web/README.md)
- [Mobile app](apps/mobile/README.md)
