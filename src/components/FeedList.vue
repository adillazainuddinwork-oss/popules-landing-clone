<script setup>
import { onMounted, ref, computed } from 'vue'
import { useFeedStore } from '../stores/feed'
import FeedCard from './FeedCard.vue'

const store = useFeedStore()
const sentinel = ref(null)

const items = computed(() => store.items)
const isLoading = computed(() => store.loading)
const hasMore = computed(() => store.hasMore)
const error = computed(() => store.error)

onMounted(async () => {
  if (items.value.length === 0) await store.fetchMore()

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && hasMore.value && !isLoading.value) {
        store.fetchMore()
      }
    })
  }, { rootMargin: '200px' })

  if (sentinel.value) io.observe(sentinel.value)
})
</script>

<template>
  <div>
    <div v-if="error" class="p-4 bg-red-50 text-red-700 rounded-xl mb-6">{{ error }}</div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <FeedCard v-for="(item, i) in items" :key="item.id ?? i" :item="item" />
    </div>

    <div class="flex items-center justify-center py-8" ref="sentinel">
      <div v-if="isLoading" class="text-gray-500">Loading…</div>
      <div v-else-if="!hasMore" class="text-gray-400">You reached the end.</div>
    </div>
  </div>
</template>
