<template>
  <div>
    <SiteHeader />

    <main class="container-max py-8">
      <section class="text-center mb-10">
        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">
          Discover opportunities on <span class="text-brand-600">Popules</span>
        </h1>
        <p class="text-gray-600 mt-3">Live feed integrated from the public API with infinite scroll.</p>
      </section>

      <FeedList />
    </main>

    <footer class="border-t mt-14">
      <div class="container-max py-10 text-sm text-gray-500 flex items-center justify-between">
        <p>© {{ new Date().getFullYear() }} Popules – demo clone.</p>
        <a href="https://api.popules.com/api/feed" class="text-brand-600 hover:underline" target="_blank" rel="noreferrer">API</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import SiteHeader from './components/SiteHeader.vue'
import FeedList from './components/FeedList.vue'
</script>
