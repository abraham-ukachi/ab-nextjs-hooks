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
* @name: useAbToastQueue - Tests
* @file: __tests__/toast-queue.test.tsx
* @type: Vitest
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/

// 🧪 vitest
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
// 🪝 hook renderer
import { act, renderHook } from '@testing-library/react'
// 🖨️ server renderer (SSR snapshot check)
import { renderToString } from 'react-dom/server'
// ⚛️ element factory
import { createElement } from 'react'
// 🍞 hook under test
import useAbToastQueueDefault, { AB_TOAST_DURATION_MS, EMPTY_TOASTS, clearToasts, dismissToast, showToast, useAbToastQueue } from '../useAbToastQueue'

// ⏱️ fake timers + a clean store for every test
beforeEach(() => { vi.useFakeTimers(); clearToasts() })
afterEach(() => { clearToasts(); vi.useRealTimers() })

describe('useAbToastQueue (G12)', () => {
  it('shows a toast and auto-dismisses it after the default duration', () => {
    const { result } = renderHook(() => useAbToastQueue())
    let id = ''
    act(() => { id = result.current.show({ message: 'Saved', emoji: '✅', icon: 'info' }) })
    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0]).toMatchObject({ id, message: 'Saved', emoji: '✅', icon: 'info', persistent: false, dismissible: true, duration: AB_TOAST_DURATION_MS })
    act(() => { vi.advanceTimersByTime(AB_TOAST_DURATION_MS - 1) })
    expect(result.current.toasts).toHaveLength(1) // ⏳ not yet
    act(() => { vi.advanceTimersByTime(1) })
    expect(result.current.toasts).toHaveLength(0) // ✅ gone
    expect(result.current.toasts).toBe(EMPTY_TOASTS) // ♻️ stable empty list
  })

  it('honours a custom duration', () => {
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ message: 'Quick', duration: 500 }) })
    act(() => { vi.advanceTimersByTime(500) })
    expect(result.current.toasts).toHaveLength(0)
  })

  it('persistent: true never auto-dismisses', () => {
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ message: 'Offline', persistent: true }) })
    act(() => { vi.advanceTimersByTime(60_000) })
    expect(result.current.toasts[0]).toMatchObject({ persistent: true, duration: 0 })
    expect(vi.getTimerCount()).toBe(0)
  })

  it('duration: 0 (or negative) never auto-dismisses', () => {
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ message: 'A', duration: 0 }); result.current.show({ message: 'B', duration: -1 }) })
    act(() => { vi.advanceTimersByTime(60_000) })
    expect(result.current.toasts.map((t) => t.persistent)).toEqual([true, true])
  })

  it('keeps the action callback and dismissible flag', () => {
    const onClick = vi.fn()
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ message: 'Update ready', action: { label: 'Reload', onClick }, dismissible: false, persistent: true }) })
    const t = result.current.toasts[0]
    expect(t.action?.label).toBe('Reload')
    expect(t.dismissible).toBe(false)
    t.action?.onClick()
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('dismiss(id) removes the toast and cancels its timer', () => {
    const { result } = renderHook(() => useAbToastQueue())
    let id = ''
    act(() => { id = result.current.show({ message: 'Bye' }) })
    expect(vi.getTimerCount()).toBe(1)
    act(() => { result.current.dismiss(id) })
    expect(result.current.toasts).toHaveLength(0)
    expect(vi.getTimerCount()).toBe(0)
    act(() => { result.current.dismiss('nope') }) // 🙈 unknown id is a no-op
  })

  it('clear() removes every toast and timer', () => {
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ message: '1' }); result.current.show({ message: '2', persistent: true }); result.current.show({ message: '3' }) })
    expect(result.current.toasts).toHaveLength(3)
    act(() => { result.current.clear() })
    expect(result.current.toasts).toHaveLength(0)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('updates in place by id and resets / cancels the timer', () => {
    const { result } = renderHook(() => useAbToastQueue())
    act(() => { result.current.show({ id: 'net', message: 'first' }); result.current.show({ message: 'other', persistent: true }) })
    const created = result.current.toasts[0].createdAt
    act(() => { vi.advanceTimersByTime(3000) })
    act(() => { result.current.show({ id: 'net', message: 'second' }) }) // 🔁 timer reset
    expect(result.current.toasts.map((t) => t.message)).toEqual(['second', 'other']) // 📍 same slot
    expect(result.current.toasts[0].createdAt).toBe(created)
    act(() => { vi.advanceTimersByTime(3000) })
    expect(result.current.toasts).toHaveLength(2) // ⏳ reset worked
    act(() => { result.current.show({ id: 'net', message: 'now sticky', persistent: true }) }) // 📌 cancel timer
    act(() => { vi.advanceTimersByTime(60_000) })
    expect(result.current.toasts.map((t) => t.message)).toEqual(['now sticky', 'other'])
    expect(vi.getTimerCount()).toBe(0)
  })

  it('module helpers drive every hook instance', () => {
    const a = renderHook(() => useAbToastQueue())
    const b = renderHook(() => useAbToastQueue())
    act(() => { showToast({ id: 'x', message: 'shared' }) })
    expect(a.result.current.toasts).toBe(b.result.current.toasts)
    act(() => { dismissToast('x') })
    expect(b.result.current.toasts).toHaveLength(0)
  })

  it('renders an empty list on the server without throwing', () => {
    showToast({ message: 'client only', persistent: true }) // 🖥️ server snapshot ignores the store
    function Probe() { return createElement('span', null, String(useAbToastQueue().toasts.length)) }
    expect(renderToString(createElement(Probe))).toContain('0')
    expect(useAbToastQueueDefault).toBe(useAbToastQueue)
  })
})
