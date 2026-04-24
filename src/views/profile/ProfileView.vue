<template>
  <!-- DELETE MODAL -->
  <BaseModal
    v-if="isOpen"
    @close-modal="isOpen = false"
    title="Delete Avatar"
    description="Confirm delete"
  >
    <template #body>
      <p>Are you sure you want to delete your avatar?</p>
    </template>
    <template #footer>
      <button class="btn btn-secondary" @click="isOpen = false">Close</button>
      <button class="btn btn-danger" @click="deleteAvatar">Delete</button>
    </template>
  </BaseModal>

  <!-- CROPPER MODAL -->
  <BaseModal v-if="showModal" title="Update Avatar">
    <template #body>
      <Cropper ref="cropperRef" :src="image" class="cropper-container" />
    </template>
    <template #footer>
      <button class="btn btn-secondary" @click="showModal = false">
        Close
      </button>
      <button class="btn btn-primary" @click="updateAvatar">Update</button>
    </template>
  </BaseModal>

  <!-- PROFILE -->
  <div class="container py-5">
    <div class="card shadow-lg border-0 rounded-4 p-4">
      <!-- HEADER -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="d-flex align-items-center gap-3">
          <div class="position-relative">
            <div class="avatar-wrapper">
              <img
                :src="authStore.profile?.avatar || defaultAvatar"
                class="avatar-img"
              />

              <!-- camera -->
              <label class="avatar-edit-btn">
                <input type="file" @change="openCropper" hidden />
                <i class="bi bi-camera"></i>
              </label>

              <!-- delete -->
              <button class="delete-btn" @click="isOpen = true">
                <i class="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>

          <div>
            <h3 class="fw-bold mb-1">
              {{ authStore.profile?.firstName }}
              {{ authStore.profile?.lastName }}
            </h3>
            <p class="text-muted mb-1">
              {{ authStore.profile?.email }}
            </p>
          </div>
        </div>

        <button v-if="!isEdit" class="btn btn-dark" @click="isEdit = true">
          Edit Profile
        </button>
      </div>

      <!-- FORM -->
      <div class="row g-3">
        <div class="col-md-6">
          <input
            v-model="form.firstName"
            :disabled="!isEdit"
            class="form-control"
            @input="validateFirstName"
          />
          <small>{{ error.firstName }}</small>
        </div>

        <div class="col-md-6">
          <input
            v-model="form.lastName"
            :disabled="!isEdit"
            class="form-control"
            @input="validateLastName"
          />
          <small>{{ error.lastName }}</small>
        </div>

        <div class="col-12">
          <input
            v-model="form.email"
            :disabled="!isEdit"
            class="form-control"
            @input="validateEmail"
          />
          <small>{{ error.email }}</small>
        </div>
      </div>

      <!-- ACTIONS -->
      <div v-if="isEdit" class="mt-4 text-end">
        <button class="btn btn-light me-2" @click="cancelEdit">Cancel</button>
        <button class="btn btn-success" @click="saveProfile">
          {{ loading ? "Saving..." : "Save" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import api from "@/api/api";
import { useAuthStore } from "@/stores/useAuth";
import { validator } from "@/composables/useValidator";
import BaseModal from "@/components/ui/base/BaseModal.vue";
import { Cropper } from "vue-advanced-cropper";

/* ---------------- STATE ---------------- */
const authStore = useAuthStore();

const isOpen = ref(false);
const showModal = ref(false);
const isEdit = ref(false);
const loading = ref(false);

const image = ref(null);
const cropperRef = ref(null);

const defaultAvatar = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const form = ref({
  firstName: "",
  lastName: "",
  email: "",
});

/* ---------------- VALIDATION ---------------- */
const { validateField, error } = validator();

const validateFirstName = () =>
  validateField("firstName", form.value.firstName, "Enter first name");

const validateLastName = () =>
  validateField("lastName", form.value.lastName, "Enter last name");

const validateEmail = () =>
  validateField("email", form.value.email, "Enter email");

const validateForm = () => {
  return validateFirstName() && validateLastName() && validateEmail();
};

/* ---------------- LIFECYCLE ---------------- */
onMounted(async () => {
  if (!authStore.profile) {
    await authStore.fetchProfile();
  }
  setForm();
});

const setForm = () => {
  if (authStore.profile) {
    form.value = {
      firstName: authStore.profile.firstName,
      lastName: authStore.profile.lastName,
      email: authStore.profile.email,
    };
  }
};

watch(() => authStore.profile, setForm);

/* ---------------- ACTIONS ---------------- */
const cancelEdit = () => {
  isEdit.value = false;
  setForm();
};

const saveProfile = async () => {
  if (!validateForm()) return;

  try {
    loading.value = true;
    await api.put("/profile", form.value);
    await authStore.fetchProfile();
    isEdit.value = false;
  } finally {
    loading.value = false;
  }
};

/* ---------------- AVATAR ---------------- */
const openCropper = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  image.value = URL.createObjectURL(file);
  showModal.value = true;
};

const updateAvatar = async () => {

//   let result = cropperRef.value.getResult();
//   console.log(result.canvas);
//   let base64 = result.canvas.toDataURL();
//   console.log(base64);


//   let file = dataURLtoFile(base64, "avatar.jpg");
//   console.log(file);
//   if (!file) return;

//   let formData = new FormData();
//   formData.append("avatar", file);

//   const dataURLtoFile = (dataurl, filename) => {
//   const arr = dataurl.split(',')
//   const mime = arr[0].match(/:(.*?);/)[1]
//   const bstr = atob(arr[1])
//   let n = bstr.length
//   const u8arr = new Uint8Array(n)
//   while (n--) {
//     u8arr[n] = bstr.charCodeAt(n)
//   }
//   return new File([u8arr], filename, { type: mime })
// }



  const canvas = cropperRef.value.getResult().canvas;

  if (!canvas) return;

  canvas.toBlob(async (blob) => {
    const formData = new FormData();
    formData.append("avatar", blob);

    try {
      loading.value = true;

      await api.post("profile/avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await authStore.fetchProfile();
      showModal.value = false;
    } finally {
      loading.value = false;
    }
  });
};

const deleteAvatar = async () => {
  try {
    loading.value = true;
    await api.delete("profile/avatar");
    await authStore.fetchProfile();
  } finally {
    loading.value = false;
    isOpen.value = false;
  }
};
</script>

<style scoped>
.cropper-container {
  width: 100%;
  height: 400px;
}
/* wrapper controls EVERYTHING */
.avatar-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
}

/* avatar image */
.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

/* CAMERA (bottom-right) */
.avatar-edit-btn {
  position: absolute;
  bottom: -5px;   /* adjust this */
  right: -5px;
  width: 32px;
  height: 32px;
  background: #0d6efd;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  cursor: pointer;
}

/* DELETE (top-right) */
.delete-btn {
  position: absolute;
  bottom : -5px;
  left: -5px;
  width: 32px;
  height: 32px;
  background: #dc3545;
  color: white;
  border-radius: 50%;
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
