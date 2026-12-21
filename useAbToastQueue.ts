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
* @name: useAbToastQueue (G12)
* @file: useAbToastQueue.ts
* @type: Client hook
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*
* Example usage:
*   1+|> const { toasts, show, dismiss } = useAbToastQueue()
*    -|> show({ message: 'Copied!', emoji: '✅' }) // auto-dismisses after 4s
*    -|> show({ id: 'update', message: 'New version ready', icon: 'refresh', persistent: true,
*    -|>        action: { label: 'Reload', onClick: () => location.reload() } })
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/

'use client'

// ⚛️ React hooks (useSyncExternalStore = one shared, tear-free store for every subscriber)
import { useSyncExternalStore } from 'react'

// ⏱️ default auto-dismiss delay (ms)
export const AB_TOAST_DURATION_MS = 4000

// 🔘 an optional action button shown inside the toast (e.g. "Reload")
export interface AbToastAction {
  label: string // 🏷️ button text
  onClick: () => void // 👆 what it does
}

// ⚙️ what callers pass to `show()`
export interface AbToastOptions {
  id?: string // 🆔 auto-generated if omitted; an existing id UPDATES that toast (dedupe)
  message: string // 💬 the text
  icon?: string // 🎨 optional leading icon name (e.g. 'refresh', 'info')
  emoji?: string // 😀 optional emoji
  duration?: number // ⏱️ ms before auto-dismiss (default 4000); `<= 0` → persistent
  persistent?: boolean // 📌 never auto-dismiss
  action?: AbToastAction // 🔘 optional action button
  dismissible?: boolean // ❌ show a close control (default true)
}

// 📦 a toast as stored (normalized: every flag resolved)
export interface AbToastItem {
  id: string
  message: string
  icon?: string
  emoji?: string
  duration: number // ⏱️ resolved duration (0 when persistent)
  persistent: boolean // 📌 true when `persistent` OR `duration <= 0`
  action?: AbToastAction
  dismissible: boolean
  createdAt: number // 🕒 first time this id was shown
}

// 🪝 what `useAbToastQueue()` returns
export interface UseAbToastQueueReturn {
  toasts: readonly AbToastItem[] // 📋 visible toasts, oldest first
  show: (options: AbToastOptions) => string // ➕ returns the toast id
  dismiss: (id: string) => void // ➖ remove one
  clear: () => void // 🧹 remove all
}

// 🖥️ cached empty list: a STABLE server snapshot so React never loops
export const EMPTY_TOASTS: readonly AbToastItem[] = Object.freeze([]) as readonly AbToastItem[]

// 🗄️ module-level store (shared across every hook instance)
let toasts: readonly AbToastItem[] = EMPTY_TOASTS // 📋 immutable snapshot
const listeners = new Set<() => void>() // 👂 subscribers
const timers = new Map<string, ReturnType<typeof setTimeout>>() // ⏱️ id → auto-dismiss timer
let counter = 0 // 🔢 for generated ids

// 📣 swap the snapshot + notify
function emit(next: readonly AbToastItem[]): void {
  toasts = next.length ? next : EMPTY_TOASTS // ♻️ reuse the frozen empty list
  listeners.forEach((fn) => fn())
}

// ⏹️ cancel an id's timer (if any)
function stopTimer(id: string): void {
  const t = timers.get(id)
  if (t !== undefined) { clearTimeout(t); timers.delete(id) }
}

// ➖ dismiss one toast (no-op for unknown ids)
export function dismissToast(id: string): void {
  stopTimer(id) // ⏹️ never fire later
  if (!toasts.some((t) => t.id === id)) return // 🙈 unknown
  emit(toasts.filter((t) => t.id !== id))
}

// 🧹 dismiss every toast + cancel every timer
export function clearToasts(): void {
  timers.forEach((t) => clearTimeout(t))
  timers.clear()
  if (toasts.length) emit(EMPTY_TOASTS)
}

// ➕ show (or update, by id) a toast — callable outside React too
export function showToast(options: AbToastOptions): string {
  // 🆔 explicit id, or a fresh one
  const id = options.id ?? `ab-toast-${++counter}`
  // ⏱️ resolve duration + persistence
  const raw = options.duration ?? AB_TOAST_DURATION_MS
  const persistent = options.persistent === true || raw <= 0
  const existing = toasts.find((t) => t.id === id) // 🔁 dedupe target
  const item: AbToastItem = {
    id,
    message: options.message,
    icon: options.icon,
    emoji: options.emoji,
    duration: persistent ? 0 : raw,
    persistent,
    action: options.action,
    dismissible: options.dismissible ?? true,
    createdAt: existing?.createdAt ?? Date.now(),
  }
  // 📋 replace in place (keeps its position) or append
  emit(existing ? toasts.map((t) => (t.id === id ? item : t)) : [...toasts, item])
  // ⏱️ (re)schedule: an update always resets the old timer
  stopTimer(id)
  if (!persistent) timers.set(id, setTimeout(() => dismissToast(id), item.duration))
  return id
}

// 👂 store plumbing for useSyncExternalStore
function subscribe(fn: () => void): () => void {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}
const getSnapshot = () => toasts // 📸 same reference until something changes
const getServerSnapshot = () => EMPTY_TOASTS // 🖥️ always the cached empty list

// 🎁 stable API object (functions never change identity)
const api = { show: showToast, dismiss: dismissToast, clear: clearToasts }

/**
 * 🍞 useAbToastQueue — a shared (React-state), SSR-safe toast queue.
 *
 * - 🖥️ SSR-safe: the server and hydration see an empty list (`EMPTY_TOASTS`).
 * - 📌 `persistent: true` or `duration <= 0` → stays until `dismiss` / `clear` (e.g. update or offline toasts).
 * - 🔁 Re-using an `id` updates that toast in place and resets its timer.
 * - 🎨 Rendering is up to the UI package; this hook only owns the state.
 */
export function useAbToastQueue(): UseAbToastQueueReturn {
  // 📋 live list
  const list = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return { toasts: list, ...api }
}

// 📦 default export
export default useAbToastQueue
