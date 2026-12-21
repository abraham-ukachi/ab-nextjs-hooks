# Changelog

All notable changes to this project will be documented in this file.

## [0.2.0](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/v0.1.9...v0.2.0) (2026-12-21)

* 📶 **`useAbOnline({ defaultValue? })`** (G10): live `navigator.onLine` boolean via `useSyncExternalStore`, updated on the window `online` / `offline` events (both listeners removed on unmount). SSR and hydration render `defaultValue` (`true`), so there is no mismatch; never throws when `navigator` / `window` are missing. Helpers: `isAbOnlineNow(fallback?)` and `subscribeAbOnline(cb)`
* 🍞 **`useAbToastQueue()`** (G12) → `{ toasts, show, dismiss, clear }`: one shared, SSR-safe React toast queue (`useSyncExternalStore`, server snapshot = the cached `EMPTY_TOASTS`) for `AbToaster`. `show({ id?, message, icon?, emoji?, duration?, persistent?, action?, dismissible? })` returns the id; the default `duration` is 4000 ms (`AB_TOAST_DURATION_MS`), and `persistent: true` or `duration <= 0` never auto-dismisses (e.g. update / offline toasts). `action: { label, onClick }` adds an action button (e.g. "Reload"); `dismissible` defaults to `true`. Re-using an `id` updates that toast in place and resets (or cancels) its timer; `dismiss` / `clear` cancel timers. Module helpers `showToast`, `dismissToast` and `clearToasts` work outside React. Types: `AbToastAction`, `AbToastOptions`, `AbToastItem`, `UseAbToastQueueReturn`
* ♻️ The legacy DOM `useAbToast` (and `useToast`) is unchanged
* 📦 New entry points `./useAbOnline` and `./useAbToastQueue`; catalog 49 hooks

## [0.1.9](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/v0.1.8...v0.1.9) (2026-11-22)

* ⌨️ **`useAbHotkey(combo, handler, options?)`** (G10, D49): keyboard shortcuts with ONE listener per call. `mod+k` (`AB_HOTKEY_SEARCH`) is Meta+K (⌘) on Apple and Control+K elsewhere; pass an array for several combos. Modifiers match exactly, and letters / digits also match on `event.code`, so ⌘K works on a Cyrillic layout. SSR-safe (effects only), the latest handler is called without re-subscribing, and the listener is removed on unmount or `enabled: false`
* ✍️ In inputs / textarea / select / `contenteditable` / `role="textbox"`, a combo with `mod` / Ctrl / Meta / Alt (e.g. `mod+k`) fires by default and a bare (or Shift-only) key does not. An explicit `allowInInputs` always wins, and with several combos the default is decided per combo. IME composition (`isComposing` / keyCode 229) is always ignored, and held-down repeats are ignored unless `allowRepeat`. `preventDefault` on a match (default `true`); events another listener already handled are skipped (`ignoreHandled`, default `true`), so two bindings of one combo never double-fire. Also `eventType`, `capture`, `target` and `platform`
* 🏷️ **`useAbHotkeyLabel(combo?)`** → `{ label, ariaKeyShortcuts, apple }` ("⌘K" / "Ctrl+K", "Meta+K" / "Control+K"); SSR and hydration render the Ctrl label. Also `useAbApplePlatform()` and the pure helpers `parseAbHotkey`, `matchAbHotkey`, `formatAbHotkey`, `getAbHotkeyAriaKeyshortcuts`, `isAbApplePlatform`, `isAbEditableTarget`, `allowsAbHotkeyInInputs` and `resolveAbHotkeyPlatform`
* 📦 New entry point `./useAbHotkey`; catalog 47 hooks
* ⚠️ Dev-only: `parseAbHotkey` keeps the last non-modifier key if a combo lists more than one (e.g. `mod+k+p` → `p`) and `console.warn`s; `useAbHotkey` warns if you bind bare Tab, Escape, Enter or Space (they can steal the key from the page)

## [0.1.8](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/v0.1.7...v0.1.8) (2026-11-12)

* Normalize the changelog format and backfill missing entries.

## [0.1.7](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/e0f1cf4ccd2eb6146d55462b1efc92bca50a09b3...v0.1.7) (2026-10-20)

* 🔭 **`useAbScrollSpy(ids, { rootMargin, threshold, root, enabled, initialId })`** (G46): the active section for an "On this page" TOC. One IntersectionObserver; the first visible id in order wins and the last one sticks between sections; SSR / no-IO safe. Also **`scrollToAbSection(id, { offset, updateHash, root })`**: scrolls `root` when given (a pane), else the window; smooth, or instant under reduced motion. `AB_SCROLL_SPY_ROOT_MARGIN` = `'-64px 0px -60% 0px'`
* 📏 **Panes scrolling (D35, G55):** with core 0.1.6 the page never scrolls, so pass the main pane as `root` (`useAbPage().mainScrollElement`); the spy listens to that scroller, and **at the bottom of the root the last id wins** (`lastAtBottom`, default `true`). With a `root` the default margin is `AB_SCROLL_SPY_PANE_ROOT_MARGIN` = `'0px 0px -60% 0px'` (no app bar inside a pane); the window keeps `-64px`. `scrollToAbSection` takes **`container`** (`root` stays as a deprecated alias)
* 🌗 **`abThemeScript` / `getAbThemeScript({ defaultTheme, storageKey, legacyStorageKey })`**: the inline no-flash script, server-safe at `ab-nextjs-hooks/abThemeScript`. Paints `<html>` exactly like `applyAbThemeToDocument` (tested), migrates `abTheme`, falls back to the OS scheme when storage is blocked, and JSON-encodes its options
* 📦 New entry points `./useAbScrollSpy` and `./abThemeScript`; catalog 46 hooks
* ⏭️ `useAbHotkey` (G48) is deferred to P5 (D24 a)

## [0.1.6](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/ea5eba955b74ab758655ba028eaacda306c484e4...e0f1cf4ccd2eb6146d55462b1efc92bca50a09b3) (2026-10-14)

* **useAbMedia (G10):** live `matchMedia` boolean via `useSyncExternalStore`; SSR/hydration value = `defaultValue` (false); never throws (missing `matchMedia`, invalid query); legacy `addListener` fallback. Helpers: `matchAbMedia`, `getAbMediaQueryList`
* **useAbClipboard (G10):** `{ copy, copied, error, reset }`; async Clipboard API with `execCommand('copy')` fallback; `copied` auto-resets after `resetAfter` ms (default 2000, `AB_CLIPBOARD_RESET_MS`); timer cleared on unmount. Helper: `copyAbText`
* **useAbReducedMotion (G32):** live `prefers-reduced-motion: reduce` boolean (`AB_REDUCED_MOTION_QUERY`, same string as animations); `prefersAbReducedMotionNow()`
* **useAbSwipe (G32):** Pointer Events swipe with 48px threshold or flick velocity, axis lock (vertical drags left to scrolling), `onNext` / `onPrev` flipped in RTL, `[data-ab-swipe-ignore]` zones, touch + pen by default. Pure `resolveAbSwipe` / `getAbSwipeLogical`
* **G11 cookie lifetime:** `toggleAppHello(state?, { maxAge })` / `toggleAppReady(state?, { maxAge })` (seconds, validated; default stays 7 days so it is non-breaking). Presets `AB_APP_COOKIE_MAX_AGE.oneWeek` / `.oneYear`, `resolveAbAppCookieMaxAge()`, `AbAppCookieOptions`; `useAbApp().toggleHello/toggleReady` forward the options. Cookies now use `Max-Age` instead of `Expires`. Welcome v6 uses 1 year
* **Theme system mode (G9):** `useAbThemeMode()` → `{ mode, resolvedTheme, setMode }` with `'light' | 'dark' | 'system'`; `'system'` follows `prefers-color-scheme` live. `<html>` keeps the RESOLVED class/`data-theme` (existing `.dark` CSS works) plus new `data-theme-mode`. `useAbTheme` tuple unchanged and accepts `'system'`. New `resolveAbTheme`, `isAbThemeMode`, `AB_THEME_DARK_QUERY`, `AB_THEME_MODES`. App no-flash scripts must resolve `'system'` before paint
* **Docs:** README note: the Welcome passes `{ maxAge: AB_APP_COOKIE_MAX_AGE.oneYear }` (default stays 7 days)

## [0.1.5](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/3ef634e49209da83b03a641a39d08de544157d11...ea5eba955b74ab758655ba028eaacda306c484e4) (2026-10-14)

* **useAbLocalStorage (G10):** `useState`-like localStorage hook — `[value, set, remove]`; JSON by default (custom `serialize` / `deserialize`); never throws (blocked getter, throwing `getItem` / `setItem`, quota, corrupt JSON → initial value; refused writes kept in memory); SSR-safe via `useSyncExternalStore`; synced across tabs (`storage`) and same-tab instances (`ab-local-storage` event). `typecheck` script. Helpers: `getAbLocalStorage`, `readAbLocalStorage`, `writeAbLocalStorage`

## [0.1.4](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/f8593361ac312cb236cb73ac15f4a6980e1e6d4e...3ef634e49209da83b03a641a39d08de544157d11) (2026-10-05)

* **Dialogs:** target `aside.AbAsideLayout` / `aside[data-ab-part="aside"]` (never the first `<aside>` / a sidebar)
* **Dialogs:** a cancelable backdrop click closes the dialog; `onConfirm` / `onCancel` run **then** close (return `false` to keep it open)
* **Dialogs / toasts:** text is escaped by default; pass `html: true` for trusted markup
* **Exports:** `AbDialogPart`, `DialogParams`, `DialogList`, `AbDialogResult`, `ToastParams`, theme helpers
* **Theme:** `useAbTheme` uses the `theme` key on `<html>` (class + `data-theme` + `color-scheme`), matching ab-elements-app's no-flash script; migrates legacy `abTheme` / `body[data-theme]` once
* **Menus / toasts:** same aside-layout selector as dialogs; toast uses the `.popIn` class from `ab-nextjs-animations`

## [0.1.3](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/v0.1.2...f8593361ac312cb236cb73ac15f4a6980e1e6d4e) (2026-10-03)

* Publish to npm automatically from GitHub Actions with Trusted Publishing (OIDC + provenance, no NPM_TOKEN)
* Ship only package files via `files`; `next` peer is now `^16.3.4`
* Export `./helpers/*` and `./helpers/useAbToggle` for deep imports (already in the published 0.1.2 tarball)

## [0.1.2](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/v0.1.1...v0.1.2) (2026-09-23)

* Next.js **16.3.4** / React 19 peers and eslint-config-next flat config
* Export surface expanded for client hooks + stricter TypeScript types
* Copyright year → 2026
* Smoke test asserts package version **0.1.2**
* Short barrel names are canonical (`useBrand`, `useFaq`, …); `useAb*` aliases retained
* Cookie-mutating server actions live in `server/*.actions.ts` (`'use server'`); sync `useAbApp` / `useAbAuth` stay plain modules (fixes "Server Actions must be async functions")
* `useAbTheme` hydrates from `localStorage` in `useEffect` (no render-time access)
* Auth token + cached user cookies are **httpOnly**; user JSON no longer readable from JS
* `package.json` `exports` + `files`; removed `peerDependenciesMeta` optional flags for next/react/react-dom
* README reflects **0.1.2** / `main` (dropped stale `chore/upgrade-next-16` note)

## [0.1.1](https://github.com/abraham-ukachi/ab-nextjs-hooks/compare/4ff71ca47fea1d7f08ebdcd42f0aa83b67ae1619...v0.1.1) (2026-09-16)

* Initial Next 16 tooling pass and package smoke tests

## 0.1.0 (2024-06-04)

* Initial release
