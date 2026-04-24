import { defineStore } from "pinia";
// import api from "pinia";
import { ref } from "vue";
import api from "@/api/api";

export const useArticleStore = defineStore("article", () => {
  let articles = ref([]); // list
  let articleDetail = ref(null); // single article
  let ownArticles = ref([]);

  const getArticles = async () => {
    try {
      let res = await api.get("articles");
      articles.value = res.data.data.items;
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchArticleDetail = async (id) => {
    try {
      let res = await api.get(`articles/${id}`);
      articleDetail.value = res.data.data;
    } catch (error) {
      console.log(error);
    }
  };

  let pagination = ref({
    totalPages: 0,
  });
  const fetchOwnArticles = async () => {
    try {
      let res = await api.get(`articles/own?search=&_page=1&_per_page=3&sortBy=createdAt&sortDir=asc`);
      ownArticles.value = res.data.data.items;
      pagination.value.totalPages = res.data.data.meta.totalPages;
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const createArticle = async (payload) => {
    try {
      let res = await api.post("articles", payload);

      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const uploadImage = async (id, file) => {
    try {
      const f_Data = new FormData();
      f_Data.append("thumbnail", file);
      let res = await api.post(`articles/${id}/thumbnail`, f_Data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const updateArticle = async (id, payload) => {
    try {
      let res = await api.put(`articles/${id}`, payload);
      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const deleteArticle = async (id) => {
    try {
      let res = await api.delete(`articles/${id}`);
      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };
  
  const deleteArticleThumbnail = async (id) => {
    try {
      let res = await api.delete(`articles/${id}/thumbnail`);
      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  

  return {
    articles,
    articleDetail,
    ownArticles,
    pagination,
    getArticles,
    fetchArticleDetail,
    fetchOwnArticles,
    createArticle,
    uploadImage,
    updateArticle,
    deleteArticle,
    deleteArticleThumbnail,
  };
});
