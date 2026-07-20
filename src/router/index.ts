import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../pages/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../pages/RegisterView.vue'),
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('../pages/DashboardView.vue'),
    },
  ],
})

export default router
