<template>
  <div class="card custom-card">
    <img :src="thumbnail" class="card-img-top custom-img" alt="thumbnail" />

    <div class="card-body">
      <h5 class="card-title">{{ title }}</h5>

      <p class="card-text text-muted">
        {{ shortContent }}
      </p>

      <RouterLink
        :to="{ name: 'article-preview', params: { articleID: id } }"
        class="btn btn-gradient w-100"
      >
        Read More →
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  id: Number,
  title: String,
  content: String,
  thumbnail: String,
});

// ✂️ cut content short
const shortContent = computed(() => {
  return props.content.length > 80
    ? props.content.substring(0, 80) + "..."
    : props.content;
});
</script>

<style scoped>
.custom-card {
  width: 18rem;
  border: none;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  transition: 0.3s ease;
}

.custom-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

.custom-img {
  height: 180px;
  object-fit: cover;
}

.card-title {
  font-weight: bold;
  font-size: 1.2rem;
}

.btn-gradient {
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  border: none;
  color: white;
  font-weight: bold;
  border-radius: 10px;
  transition: 0.3s;
}

.btn-gradient:hover {
  opacity: 0.9;
  transform: scale(1.05);
}
</style>