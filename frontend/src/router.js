import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import Login from './pages/Login.vue'
import Dashboard from './pages/Dashboard.vue'
import Admin from './pages/Admin.vue'
import { useAuthStore } from './stores/auth.js'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard,
      meta: { privada: true } },
    { path: '/admin', component: Admin,
      meta: { privada: true, admin: true } }
  ]
})

router.beforeEach(async to => {
  const auth = useAuthStore()
  if (to.meta.privada && !auth.autenticado)
    return '/login'
  if (to.meta.privada) {
    try {
      if (!await auth.conferir()) return '/login'
    } catch {
      return '/'
    }
  }
  if (to.meta.admin && !auth.administrador)
    return '/dashboard'
  if (to.path === '/login' && auth.autenticado)
    return '/dashboard'
})
