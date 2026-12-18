const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/IndexPage.vue') },
      { path: 'map', name: 'map', component: () => import('pages/MapPage.vue') },
      { path: 'play', name: 'play', component: () => import('pages/PlayPage.vue') },
      { path: 'notebook', name: 'notebook', component: () => import('pages/NotebookPage.vue') },
      { path: 'lab/:id?', name: 'lab', component: () => import('pages/LabPage.vue') },
      { path: 'profile', name: 'profile', component: () => import('pages/ProfilePage.vue') },
      { path: 'gallery', name: 'gallery', component: () => import('pages/GalleryPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]
export default routes
