<template>
  <UApp>
    <main class="flex min-h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 class="text-6xl font-bold text-primary">
        {{ error.statusCode }}
      </h1>
      <p class="text-muted">
        {{ error.statusMessage || 'เกิดข้อผิดพลาด' }}
      </p>
      <UButton @click="clearError({ redirect: '/' })">
        กลับสู่หน้าหลัก
      </UButton>
    </main>
  </UApp>
</template>

<script setup>
defineProps({ error: { type: Object, required: true } })
</script>
