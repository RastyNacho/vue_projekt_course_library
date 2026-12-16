<script setup>
import { useCourseStore } from '@/stores/useCourseStore'
import CourseFilterBar from '@/components/CourseFilterBar.vue'
import CourseCard from '@/components/CourseCard.vue'

const courseStore = useCourseStore()
</script>

<template>
  <div>
    <div class="page-header">
      <h1>Katalóg kurzov</h1>
      <p>Filtrujte kurzy podľa kategórie alebo kľúčového slova a pridajte si ich do svojho študijného plánu.</p>
    </div>

    <CourseFilterBar
      v-model:selected-category="courseStore.selectedCategory"
      v-model:search-query="courseStore.searchQuery"
      :categories="courseStore.categories"
      @reset="courseStore.resetFilters"
    />

    <div v-if="courseStore.filteredCourses.length" class="grid-cards">
      <CourseCard
        v-for="course in courseStore.filteredCourses"
        :key="course.id"
        :course="course"
        :is-saved="courseStore.isSaved(course.id)"
        @toggle-save="courseStore.toggleSavedCourse"
      />
    </div>

    <div v-else class="empty-state">
      <p>Zadaným kritériám nezodpovedá žiadny kurz.</p>
      <button type="button" class="btn btn-primary" @click="courseStore.resetFilters">
        Zobraziť všetky kurzy
      </button>
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2.5rem;
}

.empty-state p {
  margin-bottom: 1rem;
  color: var(--muted);
}
</style>
