<script setup>
const props = defineProps({ item: { type: Object, required: true } })

const title = props.item.title || 'Untitled'
const company = props.item.fullname || props.item.username || ''
const location = props.item.country || ''
const image = props.item.thumbnail || props.item.logo_url || null
const summary = props.item.content || ''
const url = props.item.external_link || '#'
</script>

<template>
  <article class="card p-5 flex flex-col">
    <a :href="url" target="_blank" rel="noreferrer" class="block">
      <div class="flex items-center gap-3 mb-3">
        <img v-if="image" :src="image" alt="logo" class="w-10 h-10 rounded"/>
        <div>
          <h3 class="font-semibold leading-tight">{{ title }}</h3>
          <p class="text-sm text-gray-500">{{ company }} <span v-if="location">• {{ location }}</span></p>
        </div>
      </div>
      <p v-if="summary" class="text-sm text-gray-600 line-clamp-3">{{ summary }}</p>
    </a>
  </article>
</template>
