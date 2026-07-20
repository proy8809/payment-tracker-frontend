
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useLoginForm = defineStore('useLoginForm', () => {
    const email = ref<string>('');
    const password = ref<string>('');

    return { email, password };
});
