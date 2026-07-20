<script setup lang="ts">
import * as Icons from "@lucide/vue";
import { type Component, computed } from "vue";
export type IconName = keyof typeof Icons;

const props = withDefaults(
    defineProps<{
        id: string,
        type?: string
        placeholder?: string,
        icon: string,
        label: string,
    }>(), {
        placeholder: '',
        type: 'text',
    });

const iconComponent = computed<Component>(() => {
    return Icons[props.icon as IconName] as Component;
});

const modelValue = defineModel<string | undefined>();
</script>

<template>
    <div class="mb-5">
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">{{ $props.label }}</label>
        <div class="relative">
            <component :is="iconComponent" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input :type="$props.type"
                   :id="$props.id"
                   :placeholder="$props.placeholder"
                   v-model="modelValue"
                   class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
            />
        </div>
    </div>
</template>
