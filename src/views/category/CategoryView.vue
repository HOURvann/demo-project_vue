<template>
    <h1>Category</h1>
    <BaseTable :columns="columns" />
</template>

<script setup>
import BaseTable from '@/components/ui/base/BaseTable.vue';

let columns = [
    { key: "id", name: "ID" },
    { key: "name", name: "Name" },
]
</script>