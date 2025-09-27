import { createRouter, createWebHistory } from "vue-router";
import App from "../App.vue";
import Card from "../component/Card.vue";
import About from "../component/About.vue";
import Cars from "../component/Cars.vue";
import CarsView from "../component/CarsView.vue";
import Contact from "../component/Contact.vue";
import NotFoundView from "../component/404View.vue";
import QuizViews from "@/views/QuizViews.vue";
import PQuiz from "@/views/PQuiz.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: App,
    },
    {
      path: "/home",
      redirect: "/",
    },
    {
      path: "/card",
      name: "card",
      component: Card,
    },
    {
      path: "/quiz",
      name: "quiz",
      component: QuizViews,
    },
      {
      path: "/quiz/:id",
      name: ":id",
      component: PQuiz,
    },
    {
      path: "/about",
      name: "about",
      component: About,
    },
    {
      path: "/cars",
      name: "cars",
      component: Cars,
    },
    {
      path: "/cars/:id",
      name: "CarsView",
      component: CarsView,
      children: [
        {
          path: "contact",
          component: Contact,
        },
      ],
    },
    {
      path: "/:catchall(.*)*",
      name: "not found",
      component: NotFoundView,
    },
  ],
});

export default router;
