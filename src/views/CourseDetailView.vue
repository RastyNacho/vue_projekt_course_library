<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '@/stores/useCourseStore'
import LessonChecklist from '@/components/LessonChecklist.vue'

const props = defineProps({
  slug: {
    type: String,
    required: true
  }
})

const router = useRouter()
const courseStore = useCourseStore()

const course = computed(() => courseStore.getCourseBySlug(props.slug))

function goBack() {
  router.push({ name: 'courses' })
}
</script>

<template>
  <div class="detail-page">
    <button type="button" class="btn btn-outline back-btn" @click="goBack">
      ← Späť na katalóg kurzov
    </button>

    <div v-if="course" class="detail-card">
      <div class="detail-header">
        <div>
          <span class="badge">{{ course.category }} • {{ course.level }}</span>
          <h1>{{ course.title }}</h1>
          <p class="author">Lektor: <strong>{{ course.author }}</strong> • Rozsah: {{ course.hours }} hod. • Hodnotenie: {{ course.rating }}/5</p>
        </div>

        <button
          type="button"
          class="btn"
          :class="courseStore.isSaved(course.id) ? 'btn-success' : 'btn-primary'"
          @click="courseStore.toggleSavedCourse(course.id)"
        >
          {{ courseStore.isSaved(course.id) ? 'Uložené v pláne ✓' : '+ Pridať do môjho plánu' }}
        </button>
      </div>

      <p class="summary">{{ course.summary }}</p>

      <LessonChecklist
        :lessons="course.lessons"
        :course-id="course.id"
        :check-done-fn="courseStore.isLessonDone"
        @toggle-lesson="(idx) => courseStore.toggleLessonDone(course.id, idx)"
      />
    </div>

    <div v-else class="not-found">
      <h2>Kurz sa nenašiel</h2>
      <p>Požadovaný kurz neexistuje alebo bol odstránený.</p>
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  margin-top: 1.8rem;
}

.back-btn {
  margin-bottom: 1.2rem;
}

.detail-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 2rem;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.badge {
  display: inline-block;
  background: #dbeafe;
  color: var(--primary-dark);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  margin-bottom: 0.5rem;
}

.author {
  color: var(--muted);
  font-size: 0.92rem;
  margin-top: 0.3rem;
}

.summary {
  font-size: 1.05rem;
  color: var(--text);
}

.not-found {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}
</style>
