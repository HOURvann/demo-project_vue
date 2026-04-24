<template>
  <h1>Dashboard</h1>
  <div class="admin-layout ">
    <Navbar @toggle="toggleSidebar" />
    <div class="">
      <Sidebar :isOpen="isSidebarOpen" @close="toggleSidebar" />
      <main class="content mt-5">
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import Navbar from "@/components/comment/Navbar.vue";
import Sidebar from "@/components/comment/Sidebar.vue";
import { ref } from "vue";

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
  if (isSidebarOpen.value) { 
    document.querySelector(".content").classList.remove("expanded"); 
  } else { 
    document.querySelector(".content").classList.add("expanded"); 
  }

};


</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
}

.content {
  margin-left: 250px;
  padding: 1.5rem;
  transition: margin-left 0.3s ease;
  /* flex: 1; */
}

.content.expanded {
  margin-left: 0;
}
</style>
