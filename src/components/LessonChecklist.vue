<script setup>
defineProps({
  lessons: {
    type: Array,
    required: true
  },
  courseId: {
    type: Number,
    required: true
  },
  checkDoneFn: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['toggle-lesson'])
</script>

<template>
  <div class="checklist-box">
    <h3>Osnova kurzu a postup štúdia</h3>
    <ul class="lesson-list">
      <li
        v-for="(lesson, index) in lessons"
        :key="index"
        class="lesson-item"
        :class="{ done: checkDoneFn(courseId, index) }"
      >
        <label>
          <input
            type="checkbox"
            :checked="checkDoneFn(courseId, index)"
            @change="emit('toggle-lesson', index)"
          />
          <span>{{ index + 1 }}. {{ lesson }}</span>
        </label>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.checklist-box {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.4rem;
  margin-top: 1.5rem;
}

.checklist-box h3 {
  margin-bottom: 1rem;
}

.lesson-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.lesson-item label {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  cursor: pointer;
  padding: 0.5rem 0.7rem;
  border-radius: 8px;
  background: #f8fafc;
}

.lesson-item.done span {
  text-decoration: line-through;
  color: var(--muted);
}
</style>
