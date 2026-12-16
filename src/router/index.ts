import { createRouter, createWebHistory, START_LOCATION, type RouteRecordRaw } from 'vue-router'
import { checkIncomingHandoff } from '../lib/core/collageHandoff'

// Each page is its own chunk, so visitors only download the page they open.
const LandingPage = () => import('../views/LandingPage.vue')
const AppPage = () => import('../views/AppPage.vue')
const GeneratorPage = () => import('../views/GeneratorPage.vue')
const GalleryView = () => import('../views/GalleryView.vue')
const FaqPage = () => import('../views/FaqPage.vue')

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    component: LandingPage,
  },
  {
    path: '/app',
    name: 'app',
    component: AppPage,
  },
  {
    path: '/generator',
    name: 'generator',
    component: GeneratorPage,
  },
  {
    path: '/app/gallery',
    name: 'gallery',
    component: GalleryView,
  },
  {
    path: '/faq',
    name: 'faq',
    component: FaqPage,
  },
]

const router = createRouter({
  history: createWebHistory('/kodini-color-extractor/'),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

router.beforeEach((to, from, next) => {
  // Handoff: images sent from another Kodini tool open in the gallery. Only
  // the page load decides (from === START_LOCATION); later navigation inside
  // the app is never bent back to the gallery while the offer is pending.
  if (to.name !== 'gallery' && from === START_LOCATION) {
    const hasHandoffParam = to.query.handoff === 'kodinitools'
    const hasHandoffData = !!checkIncomingHandoff()
    if (hasHandoffParam || hasHandoffData) {
      return next({ name: 'gallery', query: { ...to.query, handoff: 'kodinitools' } })
    }
  }

  // The title is set by useSeo only. A fallback set here would overwrite the
  // localized title on the first load of '/': the route's fullPath does not
  // change from the start location, so useSeo's watcher does not run again.
  next()
})

export default router
