import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import NewJokes from "./views/NewJokes.vue";
import Favourites from "./views/Favourites.vue";
import OwnJokes from "./views/OwnJokes.vue";
import About from "./views/About.vue";

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/newjokes' },
  { path: '/newjokes', name: 'NewJokes', component: NewJokes },
  { path: '/favourites', name: 'Favourites', component: Favourites },
  { path: '/ownjokes', name: 'OwnJokes', component: OwnJokes },
  { path: '/about', name: 'About', component: About },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;