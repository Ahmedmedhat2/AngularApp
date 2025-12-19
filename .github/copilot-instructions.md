<!--
Guidance for AI coding agents working in this repository.
Keep this file concise and specific — include only discoverable patterns.
-->
# Copilot / AI Agent Guidance for New-Project-Angular

Purpose: quickly orient an AI assistant to the architecture, developer workflows,
and project-specific conventions so it can make safe, small, precise changes.

- **Big picture:** This is an Angular 20 standalone application (no NgModule) bootstrapped via `bootstrapApplication` in `src/main.ts`. Server-side rendering (SSR) is enabled: see `src/main.server.ts` and `src/server.ts` which implements an Express server using `@angular/ssr/node`.

- **Where source lives:** application source root is `src/`. App-specific code is under `src/app/` (examples: `src/app/app.ts`, `src/app/app.config.ts`, `src/app/app.routes.ts`). Static/public assets live in `public/` and are wired in `angular.json`.

- **Key files to reference:**
  - `package.json` — scripts and deps (`start`, `build`, `watch`, `test`, `serve:ssr:New-Project-Angular`).
  - `angular.json` — build/serve configuration and SSR entries (`browser`: `src/main.ts`, `server`: `src/main.server.ts`, `ssr.entry`: `src/server.ts`).
  - `src/server.ts` — Express/SSR entry: static asset serving and request handler.
  - `src/main.ts` — client bootstrap via `bootstrapApplication` and `appConfig`.
  - `src/app/*` — components, services (e.g., `products.service.ts`, `cart.service.ts` show common patterns).

- **Build / run / test commands (explicit examples):**
  - Dev server: `npm start` (runs `ng serve`, default host `http://localhost:4200`).
  - Production build: `npm run build` (Angular CLI build writing to `dist/`).
  - Watch build (dev watch): `npm run watch` (`ng build --watch --configuration development`).
  - Run SSR bundle (after building with SSR enabled): `npm run serve:ssr:New-Project-Angular` which executes `node dist/New-Project-Angular/server/server.mjs`.
  - Tests: `npm test` (Karma/Jasmine per `angular.json` test builder).

- **SSR notes:**
  - `src/server.ts` expects the browser build under `dist/<project>/browser` and the server bundle under `dist/<project>/server` (see `browserDistFolder` and `serve:ssr` script). For changes that affect SSR behavior, check `app.config.server.ts` and `app.routes.server.ts` which provide server-specific configs.
  - The project uses ESM (`import.meta.dirname`) in `src/server.ts`; Node must run with ESM support on the built `server.mjs` file.

- **Patterns & conventions found in this repo (do not invent different styles):**
  - Standalone bootstrap: prefer `bootstrapApplication(App, appConfig)` in `src/main.ts` over NgModule-based bootstrap.
  - Server variants: files with `.server.ts` suffix contain SSR-specific logic (e.g., `app.config.server.ts`, `app.routes.server.ts`). Modify client files and their `.server.ts` counterparts when changing SSR behavior.
  - Services are provided at root via `@Injectable({ providedIn: 'root' })` and use RxJS or Angular Signals (see `products.service.ts` and `cart.service.ts`). When returning async data prefer Observables (RxJS `of()` + `delay()` pattern is used in `ProductsService`).
  - UI styling: `src/custom-theme.scss` is included before `src/styles.css` in the build (see `angular.json`). Preserve this ordering when adding styles.

- **Safe edits guidance for AI:**
  - Make minimal, focused changes. Prefer adding/adjusting code in `src/app/` and tests in `src/app/*.spec.ts`.
  - When changing runtime behavior, update both client (`*.ts`) and server (`*.server.ts`) variants if present.
  - Do not change `angular.json` or `package.json` scripts unless necessary — these are standard Angular CLI setups.
  - For adding endpoints, follow the pattern in `src/server.ts` and keep static file serving untouched.

- **Examples to reference when implementing features/fixes:**
  - Add a new data endpoint: follow `src/server.ts` Express route examples and return a JSON body; ensure SSR `reqHandler` still delegates rendering for other routes.
  - Add a new service: mirror `ProductsService` (use `providedIn: 'root'`), return Observables, and add a small `*.spec.ts` covering the public API.
  - Update cart behavior: follow `CartService` signal usage (`signal`, `.update()`, reading via call `this.cartItems()`); prefer signals for local UI state.

If any section is unclear or you'd like more automation (tests, CI, or ESLint/formatting rules), tell me what to include and I will iterate on this file.

--
End of guidance.
