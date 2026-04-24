import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/useAuth";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import LayoutDashboard from "@/components/layouts/LayoutDashboard.vue";
import ArticleView from "@/views/articles/ArticleView.vue";
import CreateArticleView from "@/views/articles/CreateArticleView.vue";
import ArticlePreviewView from "@/views/articles/ArticlePreviewView.vue";
import ArticleListView from "@/views/ArticleListView.vue";
import CategoryView from "@/views/category/CategoryView.vue";
import ProfileView from "@/views/profile/ProfileView.vue";
import ArticleEditView from "@/views/articles/ArticleEditView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },

    {
      path: "/",
      component: LayoutDashboard,
      children: [
        {
          path: "/dashboard",
          name: "dashboard",
          component: HomeView,
        },
        {
          path: "/article",
          name: "article",
          component: ArticleView,
          children: [
            {
              path: "",
              name: "article.index",
              component: ArticleListView,
            },
            {
              path: ":articleID",
              name: "article-preview",
              component: ArticlePreviewView,
            },
            {
              path: "/create-article",
              name: "create-article",
              component: CreateArticleView,
            },
            {
              path: "/profile",
              name: "profile",
              component: ProfileView,
            },
          
            {
              path: "/edit-article/:articleID",
              name: "edit-article",
              component: ArticleEditView,
            }
          ],
        },

        {
          path: "/category",
          name: "category",
          component: CategoryView,
        },
      ],
    },
  ],
});

router.beforeEach((to, from) => {
  let authStore = useAuthStore();
  console.log(authStore.isLogined);
  if (!authStore.isLogined && to.name != "login") {
    return "/login";
  }
  if (authStore.isLogined && to.name == "login") {
    return "/dashboard";
  }
  return true;
});

export default router;
