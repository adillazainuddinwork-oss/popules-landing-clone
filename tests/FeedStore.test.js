import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFeedStore } from '../src/stores/feed'

// Mock fetch global untuk elak panggil network sebenar
global.fetch = async () => ({
  ok: true,
  json: async () => ({ data: [{ id: 1, title: 'Item 1' }] })
})

describe('feed store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('loads and appends items', async () => {
    const store = useFeedStore()
    await store.fetchMore()
    expect(store.items.length).toBe(1)
    expect(store.offset).toBe(1)
    expect(store.hasMore).toBe(true)
  })
})
