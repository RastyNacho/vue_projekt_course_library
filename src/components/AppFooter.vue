<script setup>
defineProps({
  year: {
    type: Number,
    default: () => new Date().getFullYear()
  }
})
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p><strong>EduHub</strong> – Zápočtový projekt z predmetu Frontendové technológie ({{ year }})</p>
      <p class="footer-note">Vytvorené vo Vue.js 3 (Composition API), Vue Router a Pinia.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 4rem;
  border-top: 1px solid var(--border);
  background: #ffffff;
  padding: 1.5rem 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
