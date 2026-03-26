import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Events from '@/views/Events.vue'
import Teams from '@/views/Teams.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/events', component: Events },
  { path: '/teams', component: Teams },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
