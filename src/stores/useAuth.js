import api from "@/api/api";
import { defineStore } from "pinia";
import { computed } from "vue";
import { ref } from "vue";
export const useAuthStore = defineStore("auth", () => {
  // state management
  let message_error = ref("");
  let token = ref(localStorage.getItem("token"));
  let isLogined = computed(() => {
    return token.value;
  });

  // actions
  const login = async (data) => {
    try {
      let res = await api.post("auth/login", data);
      console.log(res);
      token.value = res.data.data.token;
      localStorage.setItem("token", token.value);
    } catch (error) {
      console.log(error.response.data.message);
      message_error.value = error.response.data.message;
    }
  };
  let profile = ref(null);

  const fetchProfile = async () => {
    try {
      let res = await api.get("auth/profile");
      console.log(res);
      profile.value = res.data.data;
    } catch (error) {
      console.log(error);
    }
  };
  const logout = async () => {

    try {
      let res = await api.delete("auth/logout");
      localStorage.removeItem("token");
      token.value = null;
      profile.value = null;
    } catch (error) {
      console.log(error);
    }
  };

  // return
  return {
    token,
    login,
    isLogined,
    message_error,
    profile,
    fetchProfile,
    logout,
  };
});
