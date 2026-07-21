<script setup lang="ts">
import ButtonControl from '@/components/controls/ButtonControl.vue';
import InputIconControl from '@/components/controls/InputIconControl.vue';
import AnonymousLayout from '@/layouts/AnonymousLayout.vue';
import router from '@/router';
import { useRegisterForm } from '@/stores/useRegisterForm';
import { storeToRefs } from 'pinia';

const { firstName, lastName, email, password, passwordConfirmation } = storeToRefs(useRegisterForm());
const { registerUser, reset } = useRegisterForm();

async function handleCreateAccountButtonClicked(): Promise<void> {
    const response = await registerUser();

    if (response.status !== 204) {
        alert(response.data.message);
        return; 
    }    

    reset();        
    router.push('/login');
}
</script>

<template>
    <AnonymousLayout
        title="Payment Tracker"
        subtitle="Create your account"
        alt-text="Already have an account?"
        alt-cta-text="Sign In"
        alt-cta-path="/login"
    >
        <template #body>
            <InputIconControl 
                id="firstName" 
                type="text" 
                placeholder="John" 
                icon="User" 
                label="First Name"
                v-model="firstName"
            />
            <InputIconControl 
                id="lastName" 
                type="text" 
                placeholder="Doe" 
                icon="User" 
                label="Last Name"
                v-model="lastName"
            />
            <InputIconControl 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                icon="Mail" 
                label="Email" 
                v-model="email"
            />
            <InputIconControl 
                id="password" 
                type="password" 
                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;" 
                icon="Lock" 
                label="Password" 
                v-model="password"
            />
            <InputIconControl 
                id="passwordConfirmation" 
                type="password" 
                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;" 
                icon="Lock" 
                label="Confirm Password" 
                v-model="passwordConfirmation"
            />
            <ButtonControl 
                label="Create Account" 
                variant="primary" 
                @click="handleCreateAccountButtonClicked" 
            />
        </template>
    </AnonymousLayout>
</template>
