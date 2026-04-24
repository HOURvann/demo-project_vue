<script setup>
import { defineStore } from "pinia";
import ArticleCard from "@/components/ui/base/ArticleCard.vue";
import { useArticleStore } from "@/stores/useArticle";
import { onMounted } from "vue";

const articleStore = useArticleStore();

onMounted(() => {
  articleStore.getArticles();
});
</script>

<template>
  <main>
    <div class="container">
      <div class="row">
        <div
          class="col-md-4"
          v-for="article in articleStore.articles"
          :key="article.id"
        >
          <ArticleCard
            :id="article.id"
            :title="article.title"
            :content="article.content"
            :thumbnail="article.thumbnail"
          />
        </div>
      </div>
    </div>
  </main>
</template>
