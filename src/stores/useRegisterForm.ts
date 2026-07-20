import { defineStore } from "pinia";
import { ref } from "vue";

export const useRegisterForm = defineStore('useRegisterForm', () => {
    const firstName = ref<string>('');
    const lastName = ref<string>('');
    const email = ref<string>('');
    const password = ref<string>('');
    const confirmPassword = ref<string>('');

    return { firstName, lastName, email, password, confirmPassword };
});