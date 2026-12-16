<script setup>
import { RouterLink } from 'vue-router'
import { useCourseStore } from '@/stores/useCourseStore'
import StatSummaryBox from '@/components/StatSummaryBox.vue'
import CourseCard from '@/components/CourseCard.vue'

const courseStore = useCourseStore()
</script>

<template>
  <div>
    <div class="page-header">
      <h1>Môj študijný plán</h1>
      <p>Prehľad kurzov, ktoré máte aktuálne uložené v globálnom stave aplikácie (Pinia).</p>
    </div>

    <StatSummaryBox
      :total-courses="courseStore.courses.length"
      :saved-courses-count="courseStore.savedCount"
      :total-hours="courseStore.totalHours"
    />

    <div v-if="courseStore.savedCourses.length" class="grid-cards">
      <CourseCard
        v-for="course in courseStore.savedCourses"
        :key="course.id"
        :course="course"
        :is-saved="true"
        @toggle-save="courseStore.toggleSavedCourse"
      />
    </div>

    <div v-else class="empty-plan">
      <h3>Zatiaľ nemáte uložené žiadne kurzy</h3>
      <p>Prejdite do katalógu a pridajte si kurzy, ktoré chcete študovať.</p>
      <RouterLink :to="{ name: 'courses' }" class="btn btn-primary">
        Prejsť do katalógu
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.empty-plan {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2.5rem;
  text-align: center;
}

.empty-plan p {
  color: var(--muted);
  margin: 0.5rem 0 1.2rem;
}
</style>
