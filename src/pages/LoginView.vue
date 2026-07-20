<script setup lang="ts">
import AnonymousLayout from "@/layouts/AnonymousLayout.vue";
import InputControl from "@/components/inputs/InputControl.vue";
import ButtonControl from "@/components/buttons/ButtonControl.vue";
import { storeToRefs } from "pinia";
import { useLoginForm } from "@/stores/useLoginForm";

const { email, password } = storeToRefs(useLoginForm());

function handleSignInButtonClicked(): void {
    alert(email.value + ' is the email entered');
    alert(password.value + ' is the password entered');
}
</script>

<template>
    <AnonymousLayout
        title="Payment Tracker"
        subtitle="Sign in to your account"
        alt-text="Don't have an account?"
        alt-cta-text="Register"
        alt-cta-path="/register"
    >
        <template #body>
            <InputControl id="email"
                           type="email"
                           placeholder="you@example.com"
                           iconName="Mail"
                           label="Email"
                           v-model="email"
            />
            <InputControl id="password"
                           type="password"
                           placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;"
                           iconName="Lock"
                           label="Password"
                           v-model="password"
            />
            <ButtonControl label="Sign In" variant="primary" @click="handleSignInButtonClicked" />
        </template>
    </AnonymousLayout>
</template>
