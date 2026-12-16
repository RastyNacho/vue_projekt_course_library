<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '@/stores/useCourseStore'

const router = useRouter()
const courseStore = useCourseStore()

const title = ref('')
const category = ref('Frontend')
const level = ref('Začiatočník')
const hours = ref(6)
const author = ref('')
const summary = ref('')
const lessonsText = ref('')
const errorMessage = ref('')

// Watcher zabezpečí, aby počet hodín neklesol pod 1
watch(hours, (newVal) => {
  if (newVal < 1) {
    hours.value = 1
  }
})

function submitForm() {
  if (!title.value.trim() || !author.value.trim() || !summary.value.trim()) {
    errorMessage.value = 'Vyplňte prosím názov kurzu, meno lektora a stručný popis.'
    return
  }

  const parsedLessons = lessonsText.value
    .split('')
    .map((line) => line.trim())
    .filter(Boolean)

  courseStore.addNewCourse({
    title: title.value.trim(),
    category: category.value,
    level: level.value,
    hours: hours.value,
    author: author.value.trim(),
    summary: summary.value.trim(),
    lessons: parsedLessons
  })

  router.push({ name: 'courses' })
}
</script>

<template>
  <div class="form-wrapper">
    <div class="page-header">
      <h1>Pridať nový kurz</h1>
      <p>Formulár využíva reaktívne viazanie <code>v-model</code> a ukladá nový kurz priamo do Pinia store.</p>
    </div>

    <form class="course-form" @submit.prevent="submitForm">
      <p v-if="errorMessage" class="error-banner">{{ errorMessage }}</p>

      <div class="form-group">
        <label for="title">Názov kurzu *</label>
        <input id="title" v-model="title" type="text" placeholder="Napr. Pokročilé vzory vo Vue 3" />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="category">Kategória</label>
          <select id="category" v-model="category">
            <option value="Frontend">Frontend</option>
            <option value="Architektúra">Architektúra</option>
            <option value="Dizajn">Dizajn</option>
            <option value="Programovanie">Programovanie</option>
            <option value="DevOps">DevOps</option>
          </select>
        </div>

        <div class="form-group">
          <label for="level">Náročnosť</label>
          <select id="level" v-model="level">
            <option value="Začiatočník">Začiatočník</option>
            <option value="Mierne pokročilý">Mierne pokročilý</option>
            <option value="Pokročilý">Pokročilý</option>
          </select>
        </div>

        <div class="form-group">
          <label for="hours">Rozsah (hodiny)</label>
          <input id="hours" v-model.number="hours" type="number" min="1" max="100" />
        </div>
      </div>

      <div class="form-group">
        <label for="author">Meno lektora *</label>
        <input id="author" v-model="author" type="text" placeholder="Napr. Ing. Jana Nováková" />
      </div>

      <div class="form-group">
        <label for="summary">Stručný popis kurzu *</label>
        <textarea id="summary" v-model="summary" rows="3" placeholder="Čo sa študent v kurze naučí..."></textarea>
      </div>

      <div class="form-group">
        <label for="lessons">Osnova lekcií (každá lekcia na nový riadok)</label>
        <textarea
          id="lessons"
          v-model="lessonsText"
          rows="4"
          placeholder="Úvod do témy&#10;Praktické ukážky&#10;Záverečný projekt"
        ></textarea>
      </div>

      <button type="submit" class="btn btn-primary">Uložiť kurz do katalógu</button>
    </form>
  </div>
</template>

<style scoped>
.form-wrapper {
  max-width: 720px;
}

.course-form {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-weight: 600;
  font-size: 0.9rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.6rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.95rem;
}

.error-banner {
  background: #fee2e2;
  color: var(--danger);
  padding: 0.7rem 1rem;
  border-radius: 8px;
  font-weight: 600;
}
</style>
