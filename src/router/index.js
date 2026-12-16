import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CoursesView from '../views/CoursesView.vue'
import CourseDetailView from '../views/CourseDetailView.vue'
import StudyPlanView from '../views/StudyPlanView.vue'
import AddCourseView from '../views/AddCourseView.vue'

const router = createRouter({
  // WebHashHistory zabezpečuje bezchybnú funkčnosť podstránok aj po nasadení na GitHub Pages
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/kurzy',
      name: 'courses',
      component: CoursesView
    },
    {
      path: '/kurz/:slug',
      name: 'course-detail',
      component: CourseDetailView,
      props: true
    },
    {
      path: '/moj-plan',
      name: 'study-plan',
      component: StudyPlanView
    },
    {
      path: '/pridat-kurz',
      name: 'add-course',
      component: AddCourseView
    }
  ]
})

export default router
