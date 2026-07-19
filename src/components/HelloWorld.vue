<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '../api/client.js'

const message = ref('Loading...')

onMounted(async () => {
    try {
        const { data } = await api.get('/api/hello')
        message.value = data.message
    } catch (error) {
        message.value = 'Error connecting to API'
        console.error(error)
    }
})
</script>

<template>
    <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900">Payment Tracker</h1>
        <p class="mt-4 text-lg text-gray-600">
            API says: <span class="font-mono text-indigo-600">{{ message }}</span>
        </p>
    </div>
</template>
