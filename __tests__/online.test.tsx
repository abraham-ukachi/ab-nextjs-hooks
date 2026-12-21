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
* @name: useAbOnline - Tests
* @file: __tests__/online.test.tsx
* @type: Vitest
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/

// 🧪 vitest
import { afterEach, describe, expect, it, vi } from 'vitest'
// 🪝 hook renderer
import { act, renderHook } from '@testing-library/react'
// 🖨️ server renderer (SSR snapshot check)
import { renderToString } from 'react-dom/server'
// ⚛️ element factory
import { createElement } from 'react'
// 📶 hook under test
import useAbOnlineDefault, { isAbOnlineNow, subscribeAbOnline, useAbOnline } from '../useAbOnline'

// 🎭 flip navigator.onLine from the test
function setOnline(value: boolean) {
  Object.defineProperty(window.navigator, 'onLine', { configurable: true, get: () => value })
}

// 🧹 back to online + restore spies
afterEach(() => { setOnline(true); vi.restoreAllMocks() })

describe('useAbOnline (G10)', () => {
  it('returns true when the browser is online', () => {
    setOnline(true) // 🟢
    const { result } = renderHook(() => useAbOnline())
    expect(result.current).toBe(true)
  })

  it('returns false when the browser starts offline', () => {
    setOnline(false) // 🔴
    const { result } = renderHook(() => useAbOnline())
    expect(result.current).toBe(false)
  })

  it('follows online → offline → online transitions', () => {
    setOnline(true)
    const { result } = renderHook(() => useAbOnline())
    expect(result.current).toBe(true)
    act(() => { setOnline(false); window.dispatchEvent(new Event('offline')) }) // 🔴
    expect(result.current).toBe(false)
    act(() => { setOnline(true); window.dispatchEvent(new Event('online')) }) // 🟢
    expect(result.current).toBe(true)
  })

  it('removes both listeners on unmount', () => {
    const add = vi.spyOn(window, 'addEventListener') // 👀
    const remove = vi.spyOn(window, 'removeEventListener') // 👀
    const { unmount } = renderHook(() => useAbOnline())
    const added = add.mock.calls.filter(([t]) => t === 'online' || t === 'offline').map(([t, fn]) => [t, fn])
    expect(added.map(([t]) => t).sort()).toEqual(['offline', 'online'])
    unmount() // 🧹
    for (const [t, fn] of added) expect(remove).toHaveBeenCalledWith(t, fn)
  })

  it('does not re-render after unmount when events fire', () => {
    let renders = 0 // 🔢
    const { unmount } = renderHook(() => { renders++; return useAbOnline() })
    const before = renders
    unmount()
    act(() => { setOnline(false); window.dispatchEvent(new Event('offline')) })
    expect(renders).toBe(before) // ✅ no leak
  })

  it('subscribeAbOnline calls back on events and stops after cleanup', () => {
    const fn = vi.fn()
    const off = subscribeAbOnline(fn)
    window.dispatchEvent(new Event('offline'))
    window.dispatchEvent(new Event('online'))
    expect(fn).toHaveBeenCalledTimes(2)
    off() // 🧹
    window.dispatchEvent(new Event('offline'))
    expect(fn).toHaveBeenCalledTimes(2)
  })

  it('renders defaultValue on the server (true by default) without throwing', () => {
    setOnline(false) // 🔴 even offline, the server snapshot wins
    function Probe(props: { dv?: boolean }) { return createElement('span', null, String(useAbOnline({ defaultValue: props.dv }))) }
    expect(renderToString(createElement(Probe))).toContain('true')
    expect(renderToString(createElement(Probe, { dv: false }))).toContain('false')
  })

  it('isAbOnlineNow reads navigator and the default export is the hook', () => {
    setOnline(false)
    expect(isAbOnlineNow()).toBe(false)
    setOnline(true)
    expect(isAbOnlineNow()).toBe(true)
    expect(useAbOnlineDefault).toBe(useAbOnline)
  })
})
