<script setup>
import { RouterLink } from 'vue-router'

const props = defineProps({
  course: {
    type: Object,
    required: true
  },
  isSaved: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle-save'])

function handleSaveClick() {
  emit('toggle-save', props.course.id)
}
</script>

<template>
  <article class="course-card">
    <div class="card-top">
      <span class="tag">{{ course.category }}</span>
      <span class="level">{{ course.level }}</span>
    </div>

    <h3 class="card-title">{{ course.title }}</h3>
    <p class="card-summary">{{ course.summary }}</p>

    <ul class="card-meta">
      <li>Rozsah: <strong>{{ course.hours }} hod.</strong></li>
      <li>Hodnotenie: <strong>{{ course.rating }} / 5</strong></li>
      <li>Lektor: {{ course.author }}</li>
    </ul>

    <div class="card-actions">
      <RouterLink
        :to="{ name: 'course-detail', params: { slug: course.slug } }"
        class="btn btn-primary"
      >
        Detail kurzu
      </RouterLink>

      <button
        type="button"
        class="btn"
        :class="isSaved ? 'btn-success' : 'btn-outline'"
        @click="handleSaveClick"
      >
        {{ isSaved ? 'V pláne ✓' : '+ Do plánu' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.course-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: box-shadow 0.2s, transform 0.2s;
}

.course-card:hover {
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.07);
  transform: translateY(-2px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.tag {
  background: #dbeafe;
  color: var(--primary-dark);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.level {
  font-size: 0.8rem;
  color: var(--muted);
}

.card-title {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
}

.card-summary {
  color: var(--muted);
  font-size: 0.92rem;
  margin-bottom: 1rem;
}

.card-meta {
  list-style: none;
  font-size: 0.85rem;
  color: var(--muted);
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.card-actions {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}
</style>
