import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCourseStore = defineStore('courses', () => {
  // State – zoznam kurzov, uložené kurzy (záložky) a posledne zobrazené ID
  const courses = ref([
    {
      id: 1,
      slug: 'vuejs-3-zaklady',
      title: 'Vue.js 3 & Composition API',
      category: 'Frontend',
      level: 'Začiatočník',
      hours: 12,
      rating: 4.9,
      author: 'Ing. Peter Kováč',
      summary: 'Kompletný úvod do reaktivity, SFC komponentov, props, emits a životného cyklu vo Vue 3.',
      lessons: [
        'Inštalácia cez Vite a štruktúra projektu',
        'Reaktivita pomocou ref() a computed()',
        'Komunikácia komponentov cez defineProps a defineEmits',
        'Životný cyklus komponentu (onMounted, watch)'
      ]
    },
    {
      id: 2,
      slug: 'vue-router-spa',
      title: 'Moderné SPA s Vue Router 4',
      category: 'Frontend',
      level: 'Mierne pokročilý',
      hours: 8,
      rating: 4.8,
      author: 'Mgr. Lucia Horváthová',
      summary: 'Tvorba jednostránkových aplikácií, dynamické trasy, pomenované cesty a programová navigácia.',
      lessons: [
        'HTML5 History mode a konfigurácia trás',
        'Dynamické parametre (:slug) a odovzdávanie props',
        'Vnorené cesty (children) a navigačné strážcovia',
        'Programové presmerovanie pomocou useRouter()'
      ]
    },
    {
      id: 3,
      slug: 'pinia-state-management',
      title: 'Správa stavu aplikácie v Pinia',
      category: 'Architektúra',
      level: 'Mierne pokročilý',
      hours: 6,
      rating: 4.9,
      author: 'Ing. Marek Varga',
      summary: 'Centralizované úložisko dát pomocou Setup Stores, getters a reaktívnych akcií.',
      lessons: [
        'Rozdiel medzi lokálnym a globálnym stavom',
        'Definovanie úložiska cez defineStore()',
        'Práca s getters (computed) a akciami',
        'Prepojenie viacerých komponentov na jeden store'
      ]
    },
    {
      id: 4,
      slug: 'css3-grid-flexbox',
      title: 'Responzívny dizajn v čistom CSS3',
      category: 'Dizajn',
      level: 'Začiatočník',
      hours: 10,
      rating: 4.7,
      author: 'Bc. Nina Kráľová',
      summary: 'Tvorba moderných responzívnych layoutov bez externých CSS knižníc pomocou Grid a Flexbox.',
      lessons: [
        'CSS premenné a systém dizajnových tokenov',
        'Flexbox pre navigácie a zarovnanie prvkov',
        'CSS Grid pre mriežky kariet a rozloženie stránky',
        'Prístupnosť a sémantické značky HTML5'
      ]
    },
    {
      id: 5,
      slug: 'javascript-es6-async',
      title: 'Moderný JavaScript (ES6+)',
      category: 'Programovanie',
      level: 'Začiatočník',
      hours: 14,
      rating: 4.8,
      author: 'RNDr. Tomáš Bielik',
      summary: 'Práca s poľami, deštrukturalizácia, moduly a asynchrónne operácie v modernom JS.',
      lessons: [
        'Arrow funkcie, spread/rest operátor a deštrukturalizácia',
        'Metódy polí: map, filter, reduce, find',
        'ES moduly (import / export)',
        'Promises a async / await v praxi'
      ]
    },
    {
      id: 6,
      slug: 'git-github-pages-deploy',
      title: 'Git workflow a nasadenie na GitHub Pages',
      category: 'DevOps',
      level: 'Začiatočník',
      hours: 5,
      rating: 4.6,
      author: 'Ing. Peter Kováč',
      summary: 'Správa zdrojového kódu vo verejnom repozitári a publikovanie statického buildu na GitHub Pages.',
      lessons: [
        'Základné príkazy Git (commit, branch, push)',
        'Štruktúra verejného repozitára a README',
        'Produkčný build aplikácie cez Vite (npm run build)',
        'Konfigurácia GitHub Pages pre Vue SPA'
      ]
    }
  ])

  const savedCourseIds = ref([1, 3])
  const completedLessons = ref({
    1: [0, 1]
  })
  const searchQuery = ref('')
  const selectedCategory = ref('Všetky')

  // Getters (computed)
  const categories = computed(() => {
    const unique = new Set(courses.value.map((c) => c.category))
    return ['Všetky', ...unique]
  })

  const filteredCourses = computed(() => {
    return courses.value.filter((course) => {
      const matchesCategory =
        selectedCategory.value === 'Všetky' || course.category === selectedCategory.value
      const q = searchQuery.value.trim().toLowerCase()
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.author.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  })

  const savedCourses = computed(() =>
    courses.value.filter((c) => savedCourseIds.value.includes(c.id))
  )

  const savedCount = computed(() => savedCourseIds.value.length)

  const totalHours = computed(() =>
    savedCourses.value.reduce((acc, c) => acc + c.hours, 0)
  )

  // Actions
  function getCourseBySlug(slug) {
    return courses.value.find((c) => c.slug === slug)
  }

  function isSaved(courseId) {
    return savedCourseIds.value.includes(courseId)
  }

  function toggleSavedCourse(courseId) {
    const idx = savedCourseIds.value.indexOf(courseId)
    if (idx === -1) {
      savedCourseIds.value.push(courseId)
    } else {
      savedCourseIds.value.splice(idx, 1)
    }
  }

  function toggleLessonDone(courseId, lessonIndex) {
    if (!completedLessons.value[courseId]) {
      completedLessons.value[courseId] = []
    }
    const list = completedLessons.value[courseId]
    const idx = list.indexOf(lessonIndex)
    if (idx === -1) {
      list.push(lessonIndex)
    } else {
      list.splice(idx, 1)
    }
  }

  function isLessonDone(courseId, lessonIndex) {
    return completedLessons.value[courseId]?.includes(lessonIndex) ?? false
  }

  function addNewCourse(payload) {
    const nextId = courses.value.length
      ? Math.max(...courses.value.map((c) => c.id)) + 1
      : 1
    const slug = payload.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    courses.value.push({
      id: nextId,
      slug: `${slug}-${nextId}`,
      title: payload.title,
      category: payload.category,
      level: payload.level,
      hours: Number(payload.hours) || 4,
      rating: 5.0,
      author: payload.author,
      summary: payload.summary,
      lessons: payload.lessons.length
        ? payload.lessons
        : ['Úvod do problematiky', 'Praktické cvičenie']
    })
  }

  function resetFilters() {
    searchQuery.value = ''
    selectedCategory.value = 'Všetky'
  }

  return {
    courses,
    savedCourseIds,
    searchQuery,
    selectedCategory,
    categories,
    filteredCourses,
    savedCourses,
    savedCount,
    totalHours,
    getCourseBySlug,
    isSaved,
    toggleSavedCourse,
    toggleLessonDone,
    isLessonDone,
    addNewCourse,
    resetFilters
  }
})
