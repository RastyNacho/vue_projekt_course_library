<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  savedCount: {
    type: Number,
    required: true
  }
})
</script>

<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <RouterLink :to="{ name: 'home' }" class="brand">
        <span class="brand-badge">Vue 3</span>
        <span>EduHub</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Hlavná navigácia">
        <RouterLink :to="{ name: 'home' }">Domov</RouterLink>
        <RouterLink :to="{ name: 'courses' }">Katalóg kurzov</RouterLink>
        <RouterLink :to="{ name: 'study-plan' }">
          Môj študijný plán
          <span class="pill">{{ savedCount }}</span>
        </RouterLink>
        <RouterLink :to="{ name: 'add-course' }">+ Pridať kurz</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-weight: 800;
  font-size: 1.25rem;
  color: var(--text);
  text-decoration: none;
}

.brand-badge {
  background: var(--primary);
  color: #fff;
  font-size: 0.78rem;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
}

.nav-links a {
  text-decoration: none;
  color: var(--muted);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0.35rem 0.5rem;
  border-radius: 6px;
  transition: color 0.2s, background-color 0.2s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: var(--primary);
  background-color: #eff6ff;
}

.pill {
  background: var(--primary);
  color: #fff;
  font-size: 0.75rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  margin-left: 0.25rem;
}
</style>
