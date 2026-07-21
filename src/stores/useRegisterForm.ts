import { client } from "@/api/AxiosClient";
import { AxiosResponse } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export type UserForList = {
    id: number,
    email: string,
    firstName: string,
    lastName: string,
    roles: string[],
}

export type UserForListResponse = {
    data: UserForList[],
    meta: {
        currentPage: number,
        lastPage: number,
        perPage: number,
        total: number
    },
    status: number
};


export const useRegisterForm = defineStore('useRegisterForm', () => {
    const firstName = ref<string>('');
    const lastName = ref<string>('');
    const email = ref<string>('');
    const password = ref<string>('');
    const passwordConfirmation = ref<string>('');

    async function registerUser(): Promise<AxiosResponse> 
    {
        const response = await client.post('/v1/users', {
            email: email.value,
            firstName: firstName.value,
            lastName: lastName.value,
            password: password.value,
            passwordConfirmation: passwordConfirmation.value
        })

        return response;
    }

    function reset(): void
    {
        firstName.value = '';
        lastName.value = '';
        email.value = '';
        password.value = '';
        passwordConfirmation.value = '';
    }

    return { firstName, lastName, email, password, passwordConfirmation, registerUser, reset };
});