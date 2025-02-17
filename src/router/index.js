import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegistrationView.vue'),
    },
    {
      //Das ist nur zum Testen des vorläufigen Test-Dashboards - IST SPÄTER ZU LÖSCHEN:
      path: '/testdash',
      component: () => import('../views/DashboardViewDraft.vue'),
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
    },
    {
      path: '/users/:id',
      name: 'users',
      component: () => import('../views/AdminUserDetailsView.vue'),
        }
  ],
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token');
    if (token) {
      if (to.name == 'login'){
        next({name: 'dashboard'});
      } else {
        next()
      }
    } else {
      // User is not authenticated, redirect to login
      next({name: 'home'});
    }
  } else {
    // Non-protected route, allow access
    next();
  }
});

export default router
