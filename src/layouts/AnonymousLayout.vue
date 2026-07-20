<script setup lang="ts">
import InputIconControl from "@/components/controls/InputIconControl.vue";
import {Wallet} from "@lucide/vue";

defineProps<{
    title: string,
    subtitle: string,
    altText: string,
    altCtaText: string,
    altCtaPath: string,
}>();
</script>

<template>
    <div class="min-h-screen bg-gradient-to-br from-teal-600 to-teal-900 flex items-center justify-center p-4">
        <div class="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
            <div class="flex flex-col items-center mb-8">
                <div class="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                    <Wallet class="w-7 h-7 text-teal-600" />
                </div>
                <h1 class="text-2xl font-bold text-gray-900">{{ $props.title }}</h1>
                <p class="text-sm text-gray-500 mt-1">{{ $props.subtitle }}</p>
            </div>

            <slot name="body"></slot>

            <div class="flex items-center my-6">
                <div class="flex-1 border-t border-gray-200"></div>
                <span class="px-3 text-xs text-gray-400">or</span>
                <div class="flex-1 border-t border-gray-200"></div>
            </div>

            <p class="text-center text-sm text-gray-500">
                {{ $props.altText }}
                <router-link :to="$props.altCtaPath" class="text-teal-600 hover:text-teal-700 font-medium">
                    {{ $props.altCtaText }}
                </router-link>
            </p>
        </div>
    </div>
</template>
