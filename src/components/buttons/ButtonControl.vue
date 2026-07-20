<script setup lang="ts">
    defineProps<{
        label: string,
        type?: 'button' | 'submit' | 'reset',
        variant: 'primary' | 'secondary' | 'danger'
    }>()

    const baseClasses = "w-full text-white font-medium py-2.5 rounded-lg transition cursor-pointer";
    const variantClasses = {
        primary: "bg-teal-600 hover:bg-teal-700",
        secondary: "bg-gray-600 hover:bg-gray-700",
        danger: "bg-red-600 hover:bg-red-700"
    };
</script>

<template>
    <button :type="$props.type" :class="[baseClasses, variantClasses[$props.variant]]">
        {{ $props.label }}
    </button>
</template>
