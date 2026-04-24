<template>
  <h1>{{ props.isEdit ? "Edit Article" : "Create Article" }}</h1>
  <div class="container">
    <div class="row">
      <div class="col-7">
        <div class="mb-3">
          <label for="exampleFormControlInput1" class="form-label">title</label>
          <input
            type="text"
            class="form-control"
            id="exampleFormControlInput1"
            placeholder="text something"
            v-model="dataForm.title"
          />
        </div>
        <div class="mb-3">
          <label for="exampleFormControlTextarea1" class="form-label"
            >content</label
          >
          <textarea
            class="form-control"
            id="exampleFormControlTextarea1"
            rows="3"
            v-model="dataForm.content"
          ></textarea>
        </div>
        <select
          v-model="dataForm.categoryId"
          class="form-select"
          aria-label="Default select example"
        >
          <option :value="null" selected>Open this select menu</option>
          <option
            v-for="category in categoryStore.All_categories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </option>
        </select>
        <div class="mb-3">
          <div class="input-group mb-3">
            <input
              type="file"
              class="form-control"
              id="inputGroupFile02"
              accept="image/*"
              @change="handleFileChange"
            />
          </div>
        </div>
        <button class="btn btn-primary" @click="createTheArticle()">
          {{ props.isEdit ? "Edit" : "Create" }}
        </button>
      </div>
      <div class="col-5">
        <!-- image preview -->
        <div v-if="imagePreview">
          <p>Preview:</p>
          <img
            :src="imagePreview"
            class="img-fluid rounded"
            style="max-height: 300px; object-fit: cover"
          />
        </div>

        <div v-else>
          <p>No image selected</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useArticleStore } from "@/stores/useArticle";
import { useCategoryStore } from "@/stores/useCategory";
import { useRouter } from "vue-router";

// props
const props = defineProps({
  isEdit: {
    type: Boolean,
    default: false,
  },
  article: {
    type: Object,
    default: null,
  },
});

// stores
const articleStore = useArticleStore();
const categoryStore = useCategoryStore();
const router = useRouter();

// form state
const dataForm = ref({
  title: "",
  content: "",
  categoryId: null,
});

// image handling
const imagePreview = ref(null);
const selectedFile = ref(null);
const isSubmitting = ref(false);


const syncFormFromArticle = (article) => {
  if (!props.isEdit || !article) return;

  dataForm.value = {
    title: article.title ?? "",
    content: article.content ?? "",
    categoryId: article.category?.id ?? null,
  };

  imagePreview.value = article.thumbnail ?? null;
};

onMounted(() => {
  categoryStore.fetchCategories();
  syncFormFromArticle(props.article);
});

watch(
  () => props.article,
  (article) => {
    syncFormFromArticle(article);
  },
  { immediate: true }
);

const createTheArticle = async () => {
  if (isSubmitting.value) return;

  const payload = {
    title: dataForm.value.title,
    content: dataForm.value.content,
    categoryId: dataForm.value.categoryId,
  };

  try {
    isSubmitting.value = true;

    if (props.isEdit) {
      await articleStore.updateArticle(props.article.id, payload);

      if (selectedFile.value) {
        await articleStore.uploadImage(props.article.id, selectedFile.value);
      }

      alert("Article Updated");
    } else {
      const res = await articleStore.createArticle(payload);
      const articleId = res?.data?.id ?? res?.id;

      if (!articleId) {
        throw new Error("Article id missing from create response");
      }

      if (selectedFile.value) {
        await articleStore.uploadImage(articleId, selectedFile.value);
      }

      alert("Article Created");
      router.push({ name: "article.index" });
    }
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to save article";
    alert(message);
  } finally {
    isSubmitting.value = false;
  }
};



// file change
const handleFileChange = (event) => {
  const file = event.target.files[0];

  if (!file) {
    imagePreview.value = null;
    selectedFile.value = null;
    return;
  }

  // validate image
  if (!file.type.startsWith("image/")) {
    alert("Please select an image file");
    return;
  }

  selectedFile.value = file;
  imagePreview.value = URL.createObjectURL(file);
};



</script>
