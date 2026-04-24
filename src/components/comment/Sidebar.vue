<template>
  <aside :class="['sidebar bg-dark', { closed: !isOpen }]">
    <div class="p-3 pt-5">
      <h6 class="text-uppercase text-secondary mb-3">Admin</h6>
      <ul class="nav nav-pills flex-column gap-1">
        <li class="nav-item">
          <RouterLink
            to="/dashboard"
            class="nav-link"
            exact-active-class="active"
          >
            <i class="bi bi-house me-2"></i>Dashboard
          </RouterLink>
        </li>
        <li class="nav-item">
          <a
            class="nav-link d-flex justify-content-between align-items-center"
            href="#articleCollapse"
            data-bs-toggle="collapse"
            role="button"
            aria-controls="articleCollapse"
          >
            <span><i class="bi bi-file-text me-2"></i>My Article</span>
            <i class="bi bi-chevron-down transition-icon"></i>
          </a>
          <div class="collapse" id="articleCollapse">
            <ul class="nav flex-column ms-3 mt-1">
              <li class="nav-item">
                <RouterLink
                  to="/article"
                  class="nav-link"
                  exact-active-class="active"
                >
                  All Article
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink
                  to="/create-article"
                  class="nav-link"
                  exact-active-class="active"
                >
                  Create Article
                </RouterLink>
              </li>
            </ul>
          </div>
        </li>
        <li class="nav-item">
          <!-- link category -->
          <RouterLink
            to="/category"
            class="nav-link"
            exact-active-class="active"
          >
            <i class="bi bi-tag me-2"></i>Category
          </RouterLink>
        </li>
        <li class="nav-item mt-3">
          <a class="nav-link text-danger" href="#" @click="logout()">
            <i class="bi bi-box-arrow-right me-2" ></i>Logout
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>
<script setup>
import { useAuthStore } from '@/stores/useAuth';

const auth = useAuthStore();
function logout() {
  auth.logout();
}



defineProps({
  isOpen: Boolean,
});
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 54px;
  left: 0;
  width: 250px;
  height: calc(100vh - 56px);
  background-color: #212529;
  transition: transform 0.3s ease;
  overflow-y: auto;
  z-index: 1020;
}

.sidebar.closed {
  transform: translateX(-250px);
}

.nav-link {
  color: #adb5bd;
  transition: all 0.2s ease;
}

.nav-link.active,
.nav-link:hover {
  color: #fff;
  background-color: #343a40;
  border-radius: 0.25rem;
}

.nav-link.collapsed {
  background-color: transparent;
}

.nav-item .collapse .nav-link.active {
  background-color: #495057;
}

.transition-icon {
  transition: transform 0.3s ease;
}

.transition-icon.rotated {
  transform: rotate(180deg);
}

/* Scrollbar styling */
.sidebar::-webkit-scrollbar {
  width: 6px;
}

.sidebar::-webkit-scrollbar-track {
  background: #1a1d20;
}

.sidebar::-webkit-scrollbar-thumb {
  background: #495057;
  border-radius: 3px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background: #6c757d;
}
</style>
