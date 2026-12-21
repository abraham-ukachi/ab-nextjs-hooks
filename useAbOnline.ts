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
*
* @project: ab-nextjs-hooks
* @name: useAbOnline (G10)
* @file: useAbOnline.ts
* @type: Client hook
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*
* Example usage:
*   1+|> const isOnline = useAbOnline()
*    -|> const isOnline = useAbOnline({ defaultValue: false }) // SSR guess
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/

'use client'

// ⚛️ React hooks (useSyncExternalStore = tear-free, SSR-aware subscriptions)
import { useCallback, useSyncExternalStore } from 'react'

// ⚙️ options for useAbOnline
export interface UseAbOnlineOptions {
  // 🖥️ value used on the server AND during hydration (default true) → avoids hydration mismatches
  defaultValue?: boolean
}

// 📸 one-shot read of the connection state (no subscription) — handy outside React
export function isAbOnlineNow(fallback = true): boolean {
  // 🚫 no navigator → server render / bare env
  if (typeof navigator === 'undefined') return fallback
  // ✅ real answer when the browser exposes it, else the fallback
  return typeof navigator.onLine === 'boolean' ? navigator.onLine : fallback
}

// 👂 subscribe to the window `online` / `offline` events (shared by every hook instance)
export function subscribeAbOnline(onChange: () => void): () => void {
  // 🚫 no window → nothing to listen to, no-op unsubscribe
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('online', onChange) // 🟢 back online
  window.addEventListener('offline', onChange) // 🔴 went offline
  // 🧹 cleanup removes BOTH listeners
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

/**
 * 📶 useAbOnline — `true` while the browser reports a network connection, live-updated.
 *
 * - 🖥️ SSR-safe: the server (and the hydration pass) see `defaultValue` (true by default),
 *   then the real `navigator.onLine` is read right after hydration — no mismatch warnings.
 * - 🧯 Never throws: a missing `navigator` / `window` just returns `defaultValue`.
 * - ⚠️ `navigator.onLine === true` only means "a network exists", not "the server is reachable".
 */
export function useAbOnline(options: UseAbOnlineOptions = {}): boolean {
  // 🏁 SSR / fallback value
  const defaultValue = options.defaultValue ?? true

  // 📸 client snapshot: the current state (a primitive → always cache-safe)
  const getSnapshot = useCallback(() => isAbOnlineNow(defaultValue), [defaultValue])

  // 🖥️ server snapshot: the default value
  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue])

  // 📦 live boolean
  return useSyncExternalStore(subscribeAbOnline, getSnapshot, getServerSnapshot)
}

// 📦 default export
export default useAbOnline
