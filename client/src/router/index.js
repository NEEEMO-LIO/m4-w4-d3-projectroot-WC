import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import BlogListView from "../views/BlogListView.vue";
import BlogDetailView from "../views/BlogDetailView.vue";
import LoginView from "../views/LoginView.vue";
import ContactView from "../views/ContactView.vue";
import SignupView from "../views/SignupView.vue";
import NotFoundView from "../views/NotFoundView.vue";


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomeView },

    { path: "/blog", name: "blog", component: BlogListView },
    { path: "/blog/:id", name: "blogDetail", component: BlogDetailView, props: true },

    { path: "/contact", name: "contact", component: ContactView },

    { path: "/login", name: "login", component: LoginView },
    { path: "/signup", name: "signup", component: SignupView },

    { path: "/:pathMatch(.*)*", name: "notFound", component: NotFoundView },
  ],
});

export default router;