<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCourseStore } from '@/stores/useCourseStore'
import StatSummaryBox from '@/components/StatSummaryBox.vue'
import CourseCard from '@/components/CourseCard.vue'

const courseStore = useCourseStore()

const featuredCourses = computed(() => courseStore.courses.slice(0, 3))
</script>

<template>
  <div>
    <section class="hero">
      <span class="hero-kicker">Vzdelávací portál pre webových vývojárov</span>
      <h1>Rozvíjajte svoje zručnosti v modernom frontende</h1>
      <p>
        Vyberte si z ponuky praktických kurzov zameraných na Vue.js 3, správu stavu cez Pinia,
        smerovanie SPA a responzívny dizajn.
      </p>
      <div class="hero-actions">
        <RouterLink :to="{ name: 'courses' }" class="btn btn-primary">
          Prehliadať všetky kurzy
        </RouterLink>
        <RouterLink :to="{ name: 'study-plan' }" class="btn btn-outline">
          Otvoriť môj študijný plán ({{ courseStore.savedCount }})
        </RouterLink>
      </div>
    </section>

    <StatSummaryBox
      :total-courses="courseStore.courses.length"
      :saved-courses-count="courseStore.savedCount"
      :total-hours="courseStore.totalHours"
    />

    <section class="featured-section">
      <div class="section-head">
        <h2>Odporúčané kurzy</h2>
        <RouterLink :to="{ name: 'courses' }">Zobraziť celý katalóg →</RouterLink>
      </div>

      <div class="grid-cards">
        <CourseCard
          v-for="course in featuredCourses"
          :key="course.id"
          :course="course"
          :is-saved="courseStore.isSaved(course.id)"
          @toggle-save="courseStore.toggleSavedCourse"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, #eff6ff 0%, #ffffff 100%);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  margin-top: 2rem;
}

.hero-kicker {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.hero h1 {
  font-size: 2.1rem;
  line-height: 1.25;
  margin-bottom: 0.8rem;
  max-width: 720px;
}

.hero p {
  color: var(--muted);
  max-width: 640px;
  margin-bottom: 1.4rem;
}

.hero-actions {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.featured-section {
  margin-top: 2.2rem;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
}

.section-head a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
}
</style>
