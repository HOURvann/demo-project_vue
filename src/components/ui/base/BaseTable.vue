<template>
  <div class="container">
    <div class="row">
      <div class="col-12">
        <table class="table">
          <thead>
            <tr>
              <th v-for="column in columns" :key="column.key">
                {{ column.name }}
              </th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in items" :key="item.id">
              <td v-for="column in columns" :key="column.key + '-' + item.id">
                <slot :name="`columns-${column.key}`" :item="item">
                  {{ item[column.key] }}
                </slot>
              </td>

              <td>
                <div class="d-flex justify-content-start gap-2">
                  <button
                    class="btn btn-primary"
                    @click="$emit('edit', item.id)"
                  >
                    Edit
                  </button>
                  <button
                    class="btn btn-danger"
                    @click="$emit('delete', item.id)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>

            <!-- empty state -->
            <tr v-if="!items || items.length === 0">
              <td :colspan="columns.length + 1" class="text-center">
                No data available
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  columns: Array,
  items: Array,
});

const columns = [
  { name: "Title", key: "title" },
  { name: "Content", key: "content" },
  { name: "Thumbnail", key: "thumbnail" },
  { name: "Category", key: "category" },
];
defineEmits(["edit", "delete"]);


</script>
