<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <UInput
    v-model="model"
    icon="i-lucide-search"
    placeholder="Buscar por título ou conteúdo..."
    class="max-w-md"
  />
</template>
