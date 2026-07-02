<script setup lang="ts">
defineProps<{
  total: number
}>()
</script>

<template>
  <UPageHeader
    title="Posts"
    description="Exemplo de tela genérica com composable por domínio, nuxt-api-party e nuxt-query."
  >
    <template #links>
      <UBadge
        color="primary"
        variant="subtle"
        :label="`${total} posts`"
      />
    </template>
  </UPageHeader>
</template>
