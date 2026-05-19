import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/apps',
  },
  {
    path: '/apps',
    name: 'AppList',
    component: () => import('../views/AppList.vue'),
    meta: { title: '应用管理' },
  },
  {
    path: '/scenes',
    name: 'SceneList',
    component: () => import('../views/SceneList.vue'),
    meta: { title: '场景管理' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to) => {
  document.title = `${to.meta.title || '应用管理平台'} - 百旺数据平台`
})

export default router

