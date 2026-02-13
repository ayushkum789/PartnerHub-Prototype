import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Onboarding from '../views/Onboarding.vue'
import SalesEnablement from '../views/SalesEnablement.vue'
import ApplicationCenter from '../views/ApplicationCenter.vue'
import Performance from '../views/Performance.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/onboarding',
    name: 'Onboarding',
    component: Onboarding
  },
  {
    path: '/sales-enablement',
    name: 'SalesEnablement',
    component: SalesEnablement
  },
  {
    path: '/application-center',
    name: 'ApplicationCenter',
    component: ApplicationCenter
  },
  {
    path: '/performance',
    name: 'Performance',
    component: Performance
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
