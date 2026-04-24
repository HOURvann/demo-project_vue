import { reactive, } from "vue";

export function validator() {
  const error = reactive({
    email: "",
    password: "",
  });


  function validateField(field, value, message) {
    if (!value) {
      error[field] = message;
    } else {
      error[field] = "";
    }
    return !error[field];
  }



  return { validateField, error };
}
