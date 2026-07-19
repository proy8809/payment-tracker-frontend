<template>
    <div class="min-h-screen bg-gray-50">
        <nav class="bg-white border-b border-gray-200">
            <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <span class="self-center text-2xl font-semibold whitespace-nowrap">Payment Tracker</span>
            </div>
        </nav>

        <div class="max-w-screen-xl mx-auto p-4">
            <div class="p-6 bg-white border border-gray-200 rounded-lg shadow">
                <HelloWorld />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
</script>
