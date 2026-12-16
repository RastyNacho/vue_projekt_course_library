<script setup>
import { RouterView } from 'vue-router'
import { useCourseStore } from '@/stores/useCourseStore'
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'

const courseStore = useCourseStore()
</script>

<template>
  <div class="app-wrapper">
    <AppNavbar :saved-count="courseStore.savedCount" />

    <main class="container main-content">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
