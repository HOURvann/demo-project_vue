<template>
  <nav aria-label="Page navigation example">
    <ul class="pagination">
      {{ totalPage }}
      <li class="page-item"><a class="page-link" href="#">Previous</a></li>
      <li class="page-item" v-for="value in totalPage" :key="value"><a class="page-link" href="#">{{ value }}</a></li>
      <li class="page-item"><a class="page-link" href="#">Next</a></li>
    </ul>
  </nav>
</template>

<script setup>
let prop = defineProps({
  totalPage: Number
})
</script>
