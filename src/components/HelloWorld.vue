<script setup>
import { ref, onMounted } from 'vue'

const message = ref('Loading...')

onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/hello`)
    const data = await response.json()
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
