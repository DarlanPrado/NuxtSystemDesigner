<script setup lang="ts">
const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <UAlert
    color="error"
    variant="subtle"
    title="Não foi possível carregar os posts"
    description="Tente novamente em instantes."
    icon="i-lucide-circle-alert"
    :actions="[{
      label: 'Tentar novamente',
      color: 'error',
      variant: 'outline',
      onClick: () => emit('retry')
    }]"
  />
</template>
