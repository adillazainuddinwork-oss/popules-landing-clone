import { defineStore } from 'pinia'
import { fetchFeed } from '../services/api'

export const useFeedStore = defineStore('feed', {
  state: () => ({
    items: [],
    offset: 0,
    limit: 15,
    loading: false,
    error: '',
    hasMore: true,
  }),
  actions: {
    async fetchMore() {
      if (this.loading || !this.hasMore) return
      this.loading = true
      this.error = ''

      try {
        const { items } = await fetchFeed({ offset: this.offset, limit: this.limit })
        if (items.length === 0) {
          this.hasMore = false
          return
        }
        this.items.push(...items)
        this.offset += items.length
      } catch (e) {
        this.error = e?.message || 'Failed to load feed'
      } finally {
        this.loading = false
      }
    },
    reset() {
      this.items = []
      this.offset = 0
      this.hasMore = true
      this.error = ''
    }
  }
})
