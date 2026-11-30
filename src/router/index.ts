import { createRouter, createWebHistory, START_LOCATION, type RouteRecordRaw } from 'vue-router'
import { checkIncomingHandoff } from '../lib/core/collageHandoff'

declare module 'vue-router' {
  interface RouteMeta {
    /** Document title until useSeo sets the localized one. */
    title?: string
  }
}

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
    meta: { title: 'Kodini Color Extractor' },
  },
  {
    path: '/app',
    name: 'app',
    component: AppPage,
    meta: { title: 'App - Kodini Color Extractor' },
  },
  {
    path: '/generator',
    name: 'generator',
    component: GeneratorPage,
    meta: { title: 'Color Generator - Kodini Color Extractor' },
  },
  {
    path: '/app/gallery',
    name: 'gallery',
    component: GalleryView,
    meta: { title: 'Gallery - Kodini Color Extractor' },
  },
  {
    path: '/faq',
    name: 'faq',
    component: FaqPage,
    meta: { title: 'FAQ - Kodini Color Extractor' },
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

  document.title = to.meta.title || 'Kodini Color Extractor'
  next()
})

export default router
