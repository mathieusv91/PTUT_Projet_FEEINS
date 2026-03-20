import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogueView from '../views/CatalogueView.vue'
import AjouterRessourceView from '../views/AjouterRessourceView.vue'
import QuizProfilView from '../views/QuizProfilView.vue'

const routes = [
  {
    path: '/',
    name: 'accueil',
    component: HomeView,
  },
  {
    path: '/catalogue',
    name: 'catalogue',
    component: CatalogueView,
  },
  {
    path: '/ajouter',
    name: 'ajouter',
    component: AjouterRessourceView,
  },
  {
    path: '/quiz',
    name: 'quiz',
    component: QuizProfilView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router