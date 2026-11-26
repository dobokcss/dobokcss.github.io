import './assets/css/style.css'
import './assets/css/custom.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import DbkGist from './components/DbkGist.vue'

const pages = import.meta.glob('./views/**/*.vue')

const routes = Object.keys(pages).map((filePath) => {
  let routePath = filePath
    .replace('./views', '')
    .replace('/home.vue', '')
    .replace('.vue', '')
    .toLowerCase()

  if (routePath === '') routePath = '/'

  return {
    path: routePath,
    component: pages[filePath]
  }
})

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    app.component('DbkGist', DbkGist)
  }
)
