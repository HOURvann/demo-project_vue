<template>
  <nav class="navbar navbar-dark bg-dark px-3 fixed-top">
    <button class="btn btn-outline-light me-3" @click="emit('toggle')">
      <i class="bi bi-list"></i>
    </button>
    <a to="/" class="navbar-brand mb-0 h5">Blog</a>
    <div class="ms-auto dropdown">
      <a
        class="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
        href="#"
        role="button"
        id="profileDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <img
          :src="auth.profile?.avatar"
          class="rounded-circle me-2 img-fluid"
          alt="avatar"
          width="40"
          height="40"
        />
        <span>{{ auth.profile?.firstName }} {{ auth.profile?.lastName }}</span>
      </a>
      <ul
        class="dropdown-menu dropdown-menu-end"
        aria-labelledby="profileDropdown"
      >
        <li>
          <RouterLink class="dropdown-item" to="/profile">
            <i class="bi bi-person me-2"></i>Profile
          </RouterLink>
        </li>
        <li>
          <hr class="dropdown-divider" />
        </li>
        <li>
          <a class="dropdown-item" @click="handlelogout">
            <i class="bi bi-box-arrow-right me-2"></i>Logout
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>
<script setup>
import { useAuthStore } from "@/stores/useAuth";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const auth = useAuthStore();
let router = useRouter();

onMounted(() => {
  auth.fetchProfile();
});

async function handlelogout() {
  try {
  await auth.logout();
    // router.push("/login");
    router.push({ name: "login" });
  } 
  catch (error) {
    console.log(error);
  }
}

const emit = defineEmits(["toggle"]);
</script>
