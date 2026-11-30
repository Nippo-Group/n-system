import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import OverlayBase from '@/components/ui/OverlayBase.vue'

beforeEach(() => {
  document.body.style.overflow = 'auto'
})

afterEach(() => {
  document.body.style.overflow = ''
})

describe('OverlayBase', () => {
  it('表示中だけ背景スクロールを止め、元の設定に戻す', async () => {
    const wrapper = mount(OverlayBase, { props: { visible: false } })

    expect(document.body.style.overflow).toBe('auto')

    await wrapper.setProps({ visible: true })
    expect(document.body.style.overflow).toBe('hidden')

    await wrapper.setProps({ visible: false })
    expect(document.body.style.overflow).toBe('auto')

    wrapper.unmount()
  })

  it('複数表示されている場合は最後のオーバーレイが閉じるまでロックを維持する', () => {
    const first = mount(OverlayBase)
    const second = mount(OverlayBase)

    first.unmount()
    expect(document.body.style.overflow).toBe('hidden')

    second.unmount()
    expect(document.body.style.overflow).toBe('auto')
  })
})
