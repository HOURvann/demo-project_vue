<template>
  <div
    class="container d-flex justify-content-center align-items-center vh-100 bg-light"
  >
    <div class="card shadow-lg border-0 rounded-4 p-4" style="width: 400px">
      <div class="text-center mb-4">
        <h3 class="fw-bold">Login</h3>
        <p class="text-muted">Welcome back</p>
      </div>
      <form @submit.prevent="handlelogin()">
        <!-- Alert -->
        <div v-if="auth.message_error" class="alert alert-danger" role="alert">
          {{ auth.message_error }}
        </div>
        <!-- Email -->
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            type="email"
            class="form-control rounded-3"
            placeholder="Enter your email"
            v-model="form.email"
            @input="ValidationEmail()"
          />
          <span class="text-danger"> {{ error.email }}</span>
        </div>
        <!-- Password -->
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input
            type="password"
            class="form-control rounded-3"
            placeholder="Enter your password"
            v-model="form.password"
            @input="ValidationPassword()"
          />
          <span class="text-danger"> {{ error.password }}</span>
        </div>
        <!-- Button -->
        <div class="d-grid">
          <button type="submit" class="btn btn-primary rounded-3">
            <div
              v-if="loading"
              class="spinner-border spinner-border-sm"
              role="status"
            >
              <span class="visually-hidden">កំពុងចូល</span>
            </div>
            <div v-else>
              <span>ចូល</span>
            </div>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useAuthStore } from "@/stores/useAuth";
import { useRouter } from "vue-router";
import { validator } from "@/composables/useValidator";

let router = useRouter();
let auth = useAuthStore();

let loading = ref(false);

//validation

const { validateField, error } = validator();

function ValidationEmail() {
  return validateField("email", form.email, "Please enter your email");

}

// const validatePassword = () => validateField("password", form.password, "Please enter your password");

function ValidationPassword() {
 return validateField("password", form.password, "Please enter your password");
}

function ValidationForm() {
  let isValide = true;
  let va_email = ValidationEmail();
  let va_passward = ValidationPassword();
  if (!va_email || !va_passward) {
    isValide = false;
  }
  return isValide;
}

let form = reactive({
  email: "",
  password: "",
});
async function handlelogin() {
  console.log(form);
  console.log(!ValidationForm());
  
  if (!ValidationForm()) {
    return;
  };

  try {
    loading.value = true;
    await auth.login(form);
    router.push("/dashboard");
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
}
</script>
