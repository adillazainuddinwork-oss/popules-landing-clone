import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import FeedList from '../src/components/FeedList.vue'

// --- Mock IntersectionObserver (JSDOM tak ada API ni) ---
class IO {
  constructor(cb) { this._cb = cb }
  observe() {}
  unobserve() {}
  disconnect() {}
}
global.IntersectionObserver = IO

// --- Mock store yang digunakan oleh komponen ---
vi.mock('../src/stores/feed', () => {
  const state = { items: [{ id: 1, title: 'Mock' }], loading: false, hasMore: false, error: '' }
  return {
    useFeedStore: () => ({
      get items() { return state.items },
      get loading() { return state.loading },
      get hasMore() { return state.hasMore },
      get error() { return state.error },
      fetchMore: vi.fn()
    })
  }
})

describe('FeedList', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('renders cards', () => {
    const wrapper = mount(FeedList)
    expect(wrapper.text()).toContain('Mock')
  })
})
