<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        id: string,
        type?: string
        placeholder?: string,
        label: string,
    }>(), {
        placeholder: '',
        type: 'text',
    });

const modelValue = defineModel<string | undefined>();
</script>

<template>
    <div class="mb-5">
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">{{ $props.label }}</label>
        <div class="relative">
            <input :type="$props.type"
                   :id="$props.id"
                   :placeholder="$props.placeholder"
                   v-model="modelValue"
                   class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
            />
        </div>
    </div>
</template>
