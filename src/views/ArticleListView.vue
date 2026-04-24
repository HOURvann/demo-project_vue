<script setup>
import BaseModal from '@/components/ui/base/BaseModal.vue';
import BasePagination from '@/components/ui/base/BasePagination.vue';
import BaseTable from '@/components/ui/base/BaseTable.vue';
import { useArticleStore } from '@/stores/useArticle';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const articleStore = useArticleStore();
const router = useRouter()
const isShow = ref(false)

onMounted(() => {
    articleStore.fetchOwnArticles();
})

const column = [
    { key: 'title', label: 'Title' },
    { key: 'content', label: 'Content' },
    { key: 'thumbnail', label: 'Thumbnail' },
    { key: 'category', label: 'Category' },
]

const onEdit = (id) => {
    router.push({ name: 'edit-article', params: { articleID:id } })
}

const selectedId = ref(null);

const onDelete = (id) => {
    selectedId.value = id;
    isShow.value = true;
};

const handleDeleteArticle = async () => {
    if (!selectedId.value) return;

    await articleStore.deleteArticle(selectedId.value);
    await articleStore.fetchOwnArticles(); // refresh list

    isShow.value = false;
    selectedId.value = null;
};

</script>

<template>
    <h1>Own Article</h1>
    <BaseTable :columns="column" :items="articleStore.ownArticles" @edit="onEdit" @delete="onDelete">
        <template #columns-title="{ item }">
            <span class="text-danger">{{ item.title }}</span>
        </template>
        <template #columns-thumbnail="{ item }">
            <img :src="item.thumbnail" class="img-fluid" alt="" style="max-height: 80px; object-fit: cover">
        </template>
        <template #columns-category="{ item }">
            <span :class="item.category?.name ? 'text-success' : 'text-danger'">{{ item.category?.name || 'No Category'
                }}</span>
        </template>
    </BaseTable>

    <BaseModal v-if="isShow" @close-modal="isShow = false" title="Delete Article">
        <template #body>
            <p>Are you sur want to delete this article?</p>
        </template>
        <template #footer>
            <button type="button" class="btn btn-secondary" data-dismiss="modal" @click="isShow = false">Close</button>
            <button type="button" class="btn btn-primary" @click="handleDeleteArticle">Delete</button>
        </template>
    </BaseModal>
    {{ articleStore.pagination.totalPages }}

    <BasePagination :totalPage="articleStore.pagination.totalPages"></BasePagination>
</template>
