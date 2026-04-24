import api from "@/api/api";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useCategoryStore = defineStore("category", () => {
  let All_categories = ref([]);

  const fetchCategories = async () => {
    try {
      let res = await api.get("categories");
      All_categories.value = res.data.data.items;
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    All_categories,
    fetchCategories,
  };
});
