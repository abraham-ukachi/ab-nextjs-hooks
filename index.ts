/* 
* @license MIT
* ~~~~~~~~~~~~
* ab-nextjs-hooks
* ~~~~~~~~~~~~ 
* Copyright (c) 2026 Abraham Ukachi. The abElements Project.
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the 'Software'), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions: 
*  
* The above copyright notice and this permission notice shall be included in all 
* copies or substantial portions of the Software. 
*
* THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER 
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, 
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*
* @project: ab-nextjs-hooks
* @name: Hooks - Package Catalog
* @file: index.ts
* @type: TypeScript
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*
* Example usage:
*   1+|> // import the whole hook catalog
*    -|> import abHooks from './index'
*    -|>
*    -|> // console.log(abHooks.supportedHooks) // ==> [ { name: 'useAbTheme', ... }, ... ]
*    -|>
*
*   2+|> // grab the hooks as a named import & filter them
*    -|> import { supportedHooks } from './index'
*    -|>
*    -|> // console.log(supportedHooks.filter((hook) => hook.kind === 'server'))
*    -|>
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/



// REACT types
// REACT hooks
// REACT components


// NEXT.JS types
// NEXT.JS hooks
// NEXT.JS components


// AB types
import type { HookCatalogEntry } from './types'
// AB hooks
// AB components


// OTHER types
// OTHER hooks
// OTHER components




// ===== SUPPORTED HOOKS - PACKAGE CATALOG ===== //


// every AB hook this package ships, as a catalog entry
// (each one has a `name`, `file`, `kind` & `status`)
const supportedHooks: Array<HookCatalogEntry> = [
  // ------ CLIENT hooks (run in the browser) ------
  { name: 'useAbTheme', file: 'useAbTheme.ts', kind: 'client', status: 'Done' },
  // 🗄️ G10: throw-safe localStorage state
  { name: 'useAbLocalStorage', file: 'useAbLocalStorage.ts', kind: 'client', status: 'Done' },
  // 📐 G10: live CSS media query (SSR-safe)
  { name: 'useAbMedia', file: 'useAbMedia.ts', kind: 'client', status: 'Done' },
  // 📋 G10: copy to clipboard + short-lived `copied` flag
  { name: 'useAbClipboard', file: 'useAbClipboard.ts', kind: 'client', status: 'Done' },
  // ♿ G32: prefers-reduced-motion as a live boolean
  { name: 'useAbReducedMotion', file: 'useAbReducedMotion.ts', kind: 'client', status: 'Done' },
  // 📶 G10 (0.2.0): live online / offline state (SSR-safe)
  { name: 'useAbOnline', file: 'useAbOnline.ts', kind: 'client', status: 'Done' },
  // 🍞 G12 (0.2.0): shared toast queue (action button + persistent mode) for AbToaster
  { name: 'useAbToastQueue', file: 'useAbToastQueue.ts', kind: 'client', status: 'Done' },
  // 🔭 G46 (0.1.7): "On this page" scroll spy + reduced-motion-safe scroll
  { name: 'useAbScrollSpy', file: 'useAbScrollSpy.ts', kind: 'client', status: 'Done' },
  // ⌨️ G10 (0.1.9, D49): ⌘K / Ctrl+K hotkeys, one listener, SSR-safe
  { name: 'useAbHotkey', file: 'useAbHotkey.ts', kind: 'client', status: 'Done' },
  // 👆 G32: pointer-event swipes (threshold, axis lock, RTL)
  { name: 'useAbSwipe', file: 'useAbSwipe.ts', kind: 'client', status: 'Done' },
  { name: 'useAbMenu', file: 'useAbMenu.ts', kind: 'client', status: 'Done' },
  { name: 'useAbDialog', file: 'useAbDialog.ts', kind: 'client', status: 'Done' },
  { name: 'useAbToast', file: 'useAbToast.ts', kind: 'client', status: 'Done' },
  { name: 'useAbConfetti', file: 'useAbConfetti.ts', kind: 'client', status: 'Done' },

  // --- data & storage hooks ---
  { name: 'useAbDataIndexer', file: 'useAbDataIndexer.ts', kind: 'client', status: 'Done' },
  { name: 'useAbDataMapper', file: 'useAbDataMapper.ts', kind: 'client', status: 'Done' },

  { name: 'useBrand', file: 'useAbBrand.ts', kind: 'client', status: 'Done' },
  { name: 'useBrandRequest', file: 'useAbBrandRequest.ts', kind: 'client', status: 'Done' },
  { name: 'useBrandLabels', file: 'useAbBrandLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useBrandColors', file: 'useAbBrandColors.ts', kind: 'client', status: 'Done' },
  { name: 'useCollection', file: 'useAbCollection.ts', kind: 'client', status: 'Done' },
  { name: 'useCollectionRequest', file: 'useAbCollectionRequest.ts', kind: 'client', status: 'Done' },
  { name: 'useCollectionLabels', file: 'useAbCollectionLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useAbColorHexes', file: 'useAbColorHexes.ts', kind: 'client', status: 'Done' },
  { name: 'useColorLabels', file: 'useAbColorLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useCountryLabels', file: 'useAbCountryLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useFaq', file: 'useAbFAQ.ts', kind: 'client', status: 'Done' },
  { name: 'useFaqRequest', file: 'useAbFaqRequest.ts', kind: 'client', status: 'Done' },
  { name: 'useFilter', file: 'useAbFilter.ts', kind: 'client', status: 'Done' },
  { name: 'useFilterRequest', file: 'useAbFilterRequest.ts', kind: 'client', status: 'Done' },
  { name: 'useFilterLabels', file: 'useAbFilterLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useGenderLabels', file: 'useAbGenderLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useLensLabels', file: 'useAbLensLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useMaterialLabels', file: 'useAbMaterialLabels.ts', kind: 'client', status: 'Done' },
  { name: 'usePriceLabels', file: 'useAbPriceLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useProduct', file: 'useAbProduct.ts', kind: 'client', status: 'Done' },
  { name: 'useProductRequest', file: 'useAbProductRequest.ts', kind: 'client', status: 'Done' },
  { name: 'useProductLabels', file: 'useAbProductLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useAbProductCart', file: 'useAbProductCart.ts', kind: 'client', status: 'Done' },
  { name: 'useAbProductLikes', file: 'useAbProductLikes.ts', kind: 'client', status: 'Done' },
  { name: 'useAbProductDefaultQuantities', file: 'useAbProductDefaultQuantities.ts', kind: 'client', status: 'Done' },
  { name: 'useShapeLabels', file: 'useAbShapeLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useBranchLabels', file: 'useAbBranchLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useBridgeLabels', file: 'useAbBridgeLabels.ts', kind: 'client', status: 'Done' },
  { name: 'useAbUser', file: 'useAbUser.ts', kind: 'client', status: 'Done' },
  { name: 'useAuthRequest', file: 'useAbAuthRequest.ts', kind: 'client', status: 'Done' },

  // ------ SERVER hooks (run on the server only) ------
  { name: 'useAbApp', file: 'server/useAbApp.ts', kind: 'server', status: 'Done' },
  { name: 'useAbAuth', file: 'server/useAbAuth.ts', kind: 'server', status: 'Done' },
  { name: 'useAbNavLinks', file: 'server/useAbNavLinks.ts', kind: 'server', status: 'Done' }
]


// bundle the catalog into a package object as `abHooks`
const abHooks = { supportedHooks }


// ===== HOOK RE-EXPORTS ===== //

// ---- core / ui hooks ----
export {
  useAbTheme,
  DEFAULT_AB_THEME,
  AB_THEME_STORAGE_KEY,
  AB_THEME_LEGACY_STORAGE_KEY,
  applyAbThemeToDocument,
  readAbThemeFromStorage,
  type AbThemeResult,
  // 🌗 G9: light / dark / system
  useAbThemeMode,
  resolveAbTheme,
  isAbThemeMode,
  AB_THEME_DARK_QUERY,
  AB_THEME_MODES,
  type AbThemeMode,
  type AbResolvedTheme,
  type AbThemeModeResult,
} from './useAbTheme'
// 🗄️ G10: throw-safe localStorage state
export {
  useAbLocalStorage,
  AB_LOCAL_STORAGE_EVENT,
  getAbLocalStorage,
  readAbLocalStorage,
  writeAbLocalStorage,
  type UseAbLocalStorageOptions,
  type UseAbLocalStorageResult,
} from './useAbLocalStorage'
// 📐 G10: live CSS media query
export {
  useAbMedia,
  matchAbMedia,
  getAbMediaQueryList,
  type UseAbMediaOptions,
} from './useAbMedia'
// 📋 G10: clipboard
export {
  useAbClipboard,
  copyAbText,
  AB_CLIPBOARD_RESET_MS,
  type UseAbClipboardOptions,
  type UseAbClipboardResult,
} from './useAbClipboard'
// 📶 G10 (0.2.0): online / offline
export {
  useAbOnline,
  isAbOnlineNow,
  subscribeAbOnline,
  type UseAbOnlineOptions,
} from './useAbOnline'
// 🍞 G12 (0.2.0): React toast queue (the legacy DOM useAbToast stays below)
export {
  useAbToastQueue,
  showToast,
  dismissToast,
  clearToasts,
  EMPTY_TOASTS,
  AB_TOAST_DURATION_MS,
  type AbToastAction,
  type AbToastOptions,
  type AbToastItem,
  type UseAbToastQueueReturn,
} from './useAbToastQueue'
// ♿ G32: reduced motion
export {
  useAbReducedMotion,
  prefersAbReducedMotionNow,
  AB_REDUCED_MOTION_QUERY,
} from './useAbReducedMotion'
// 🔭 G46 (0.1.7): scroll spy for AbToc
export {
  useAbScrollSpy,
  scrollToAbSection,
  AB_SCROLL_SPY_ROOT_MARGIN,
  AB_SCROLL_SPY_PANE_ROOT_MARGIN,
  type UseAbScrollSpyOptions,
  type ScrollToAbSectionOptions,
} from './useAbScrollSpy'
// ⌨️ G10 (0.1.9, D49): keyboard shortcuts (⌘K on Apple, Ctrl+K elsewhere) + their labels
export {
  useAbHotkey,
  useAbHotkeyLabel,
  useAbApplePlatform,
  parseAbHotkey,
  matchAbHotkey,
  formatAbHotkey,
  getAbHotkeyAriaKeyshortcuts,
  isAbApplePlatform,
  isAbEditableTarget,
  allowsAbHotkeyInInputs,
  resolveAbHotkeyPlatform,
  AB_HOTKEY_SEARCH,
  type AbHotkey,
  type AbHotkeyHandler,
  type AbHotkeyLabel,
  type AbHotkeyNavigator,
  type AbHotkeyPlatform,
  type UseAbHotkeyOptions,
} from './useAbHotkey'
// 🌗 0.1.7: no-flash theme script (also server-safe at 'ab-nextjs-hooks/abThemeScript')
export {
  abThemeScript,
  getAbThemeScript,
  type AbThemeScriptOptions,
} from './abThemeScript'
// 👆 G32: swipe
export {
  useAbSwipe,
  resolveAbSwipe,
  getAbSwipeLogical,
  AB_SWIPE_IGNORE_SELECTOR,
  AB_SWIPE_THRESHOLD,
  AB_SWIPE_VELOCITY,
  AB_SWIPE_MIN_FLICK,
  AB_SWIPE_LOCK_THRESHOLD,
  type AbSwipeAxis,
  type AbSwipeDirection,
  type AbSwipeEvent,
  type AbSwipeLogical,
  type AbSwipePointerType,
  type AbSwipeThresholds,
  type UseAbSwipeOptions,
} from './useAbSwipe'
export { useAbMenu } from './useAbMenu'
export {
  useAbDialog,
  NORMAL_DIALOG,
  DEFAULT_DIALOG,
  DEFAULT_DIALOG_TIMEOUT,
  type AbDialogPart,
  type DialogList,
  type DialogParams,
  type AbDialogResult,
  type AbDialog,
} from './useAbDialog'
export {
  useAbToast,
  type ToastParams,
  type ToastCallback,
} from './useAbToast'
export { useAbConfetti } from './useAbConfetti'

// ---- data & storage hooks ----
export { useAbDataIndexer } from './useAbDataIndexer'
export { useAbDataMapper } from './useAbDataMapper'

// ---- request hooks ----
export { useBrandRequest } from './useAbBrandRequest'
export { useCollectionRequest } from './useAbCollectionRequest'
export { useFaqRequest } from './useAbFaqRequest'
export { useFilterRequest } from './useAbFilterRequest'
export { useProductRequest } from './useAbProductRequest'
export { useAuthRequest } from './useAbAuthRequest'

// ---- labels hooks ----
export { useBrandLabels } from './useAbBrandLabels'
export { useCollectionLabels } from './useAbCollectionLabels'
export { useColorLabels } from './useAbColorLabels'
export { useAbColorHexes } from './useAbColorHexes'
export { useCountryLabels } from './useAbCountryLabels'
export { useFilterLabels } from './useAbFilterLabels'
export { useGenderLabels } from './useAbGenderLabels'
export { useLensLabels } from './useAbLensLabels'
export { useMaterialLabels } from './useAbMaterialLabels'
export { usePriceLabels } from './useAbPriceLabels'
export { useShapeLabels } from './useAbShapeLabels'
export { useBranchLabels } from './useAbBranchLabels'
export { useBridgeLabels } from './useAbBridgeLabels'
export { useProductLabels } from './useAbProductLabels'

// ---- brand / product extras ----
export { useBrand } from './useAbBrand'
export { useCollection } from './useAbCollection'
export { useFilter } from './useAbFilter'
export { useProduct } from './useAbProduct'
export { useFaq } from './useAbFAQ'
export { useBrandColors } from './useAbBrandColors'
export { useAbProductCart } from './useAbProductCart'
export { useAbProductLikes } from './useAbProductLikes'
export { useAbProductDefaultQuantities } from './useAbProductDefaultQuantities'
export { useAbUser } from './useAbUser'

// ---- type exports (used across the demo playground) ----
// note: `AbUser` is a type re-export from the server auth module; using
// `export type` keeps it erased at build time (no server runtime import leaks
// into client bundles)
export type { AbUser } from './server/useAbAuth'
export type { AbCart, AbCartItem, AbProductCartParams } from './useAbProductCart'
export type { AbLikes, AbLikesItem, AbProductLikesParams } from './useAbProductLikes'
export type { AbDataIndexerParams, AbObjectStoreConfig, AbObjectStoreIndexConfig } from './useAbDataIndexer'
export type { AbDataMapperParams, AbDataMapperResult, AbMeta, AbMetaPagination, AbMapper } from './useAbDataMapper'
export type { AbRequestError, AbRequestResponse, AbRequestParams, AbRequestEndpoints } from './helpers/useAbRequest'



// ---- aliases: short names are canonical; useAb* kept for compatibility ----
export { useBrand as useAbBrand } from './useAbBrand'
export { useBrandRequest as useAbBrandRequest } from './useAbBrandRequest'
export { useBrandLabels as useAbBrandLabels } from './useAbBrandLabels'
export { useBrandColors as useAbBrandColors } from './useAbBrandColors'
export { useCollection as useAbCollection } from './useAbCollection'
export { useCollectionRequest as useAbCollectionRequest } from './useAbCollectionRequest'
export { useCollectionLabels as useAbCollectionLabels } from './useAbCollectionLabels'
export { useColorLabels as useAbColorLabels } from './useAbColorLabels'
export { useCountryLabels as useAbCountryLabels } from './useAbCountryLabels'
export { useFaq as useAbFAQ } from './useAbFAQ'
export { useFaq as useAbFaq } from './useAbFAQ'
export { useFaqRequest as useAbFaqRequest } from './useAbFaqRequest'
export { useFilter as useAbFilter } from './useAbFilter'
export { useFilterRequest as useAbFilterRequest } from './useAbFilterRequest'
export { useFilterLabels as useAbFilterLabels } from './useAbFilterLabels'
export { useGenderLabels as useAbGenderLabels } from './useAbGenderLabels'
export { useLensLabels as useAbLensLabels } from './useAbLensLabels'
export { useMaterialLabels as useAbMaterialLabels } from './useAbMaterialLabels'
export { usePriceLabels as useAbPriceLabels } from './useAbPriceLabels'
export { useProduct as useAbProduct } from './useAbProduct'
export { useProductRequest as useAbProductRequest } from './useAbProductRequest'
export { useProductLabels as useAbProductLabels } from './useAbProductLabels'
export { useShapeLabels as useAbShapeLabels } from './useAbShapeLabels'
export { useBranchLabels as useAbBranchLabels } from './useAbBranchLabels'
export { useBridgeLabels as useAbBridgeLabels } from './useAbBridgeLabels'
export { useAuthRequest as useAbAuthRequest } from './useAbAuthRequest'
export { useAbTheme as useTheme } from './useAbTheme'
export { useAbMenu as useMenu } from './useAbMenu'
export { useAbDialog as useDialog } from './useAbDialog'
export { useAbToast as useToast } from './useAbToast'
export { useAbConfetti as useConfetti } from './useAbConfetti'

// export `supportedHooks` catalog as a named export
export { supportedHooks }


// export `abHooks` package object as default
export default abHooks