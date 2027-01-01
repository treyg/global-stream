import Vue from 'vue'
import VueRouter from 'vue-router'
import About from '../views/About.vue'
import MyList from '../views/MyList.vue'
import Home from '../views/Home.vue'
import MediaShow from '../views/MediaShow.vue'
import PersonShow from '../views/PersonShow.vue'
import { setPageMeta, setCanonical } from '../pageMeta'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { title: 'About' }
  },
  {
    path: '/my-list',
    name: 'MyList',
    component: MyList,
    meta: { title: 'My List' }
  },
  // Old link format. Cloudflare encodes the "=", which breaks direct visits.
  {
    path: '/:mediaType/:id/lang=:lang',
    redirect: '/:mediaType/:id/:lang'
  },
  {
    path: '/:mediaType/:id/:lang',
    name: 'MediaShow',
    component: MediaShow
  },
  { path: '/person/:id', name: 'PersonShow', component: PersonShow }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

// Forward links from before the move to history mode, such as /#/about
router.beforeEach((to, from, next) => {
  if (to.path === '/' && to.hash.startsWith('#/')) {
    next({ path: to.hash.slice(1), replace: true })
  } else {
    next()
  }
})

router.afterEach((to) => {
  setPageMeta(to.meta)
  setCanonical(to.path)
})

export default router
