<script setup>
defineProps({
  totalCourses: {
    type: Number,
    required: true
  },
  savedCoursesCount: {
    type: Number,
    required: true
  },
  totalHours: {
    type: Number,
    required: true
  }
})
</script>

<template>
  <section class="stats-grid" aria-label="Prehľad štatistík">
    <div class="stat-item">
      <span class="stat-value">{{ totalCourses }}</span>
      <span class="stat-label">Dostupných kurzov</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">{{ savedCoursesCount }}</span>
      <span class="stat-label">Kurzov v študijnom pláne</span>
    </div>
    <div class="stat-item">
      <span class="stat-value">{{ totalHours }} hod.</span>
      <span class="stat-label">Plánovaný rozsah štúdia</span>
    </div>
  </section>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.stat-item {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--primary);
}

.stat-label {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
