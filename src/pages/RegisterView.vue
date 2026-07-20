<script setup lang="ts">
import ButtonControl from '@/components/controls/ButtonControl.vue';
import InputIconControl from '@/components/controls/InputIconControl.vue';
import AnonymousLayout from '@/layouts/AnonymousLayout.vue';
import { useRegisterForm } from '@/stores/useRegisterForm';
import { storeToRefs } from 'pinia';

const { firstName, lastName, email, password, confirmPassword } = storeToRefs(useRegisterForm());

function handleCreateAccountButtonClicked(): void {
    alert('firstName: ' + firstName.value);
    alert('lastName: ' + lastName.value);
    alert('email: ' + email.value);
    alert('password: ' + password.value);
    alert('confirmPassword: ' + confirmPassword.value);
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
                id="confirmPassword" 
                type="password" 
                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;" 
                icon="Lock" 
                label="Confirm Password" 
                v-model="confirmPassword"
            />
            <ButtonControl 
                label="Create Account" 
                variant="primary" 
                @click="handleCreateAccountButtonClicked" 
            />
        </template>
    </AnonymousLayout>
</template>
