<template>
   <ArticleForm v-if="articleStore.articleDetail" :is-edit="true" :article="articleStore.articleDetail" />
</template>

<script setup>
import ArticleForm from '@/components/form/ArticleForm.vue';
import { useArticleStore } from '@/stores/useArticle';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
const articleStore = useArticleStore()

onMounted(async () => {
    await articleStore.fetchArticleDetail(route.params.articleID)
})
</script>
