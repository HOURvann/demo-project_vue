<template>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <img :src="articleStore.articles?.thumbnail" alt="">

                    <div class="card-body">

                        <h1>{{ articleStore.articles?.title }}</h1>
                        <p>{{ articleStore.articles?.content }}</p>
                        <img src="" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

import { useArticleStore } from '@/stores/useArticle';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const articleStore = useArticleStore();
const route = useRoute();

onMounted(() => {
    articleStore.fetchArticleDetail(route.params.articleID);
})

</script>