<script setup lang="ts">
withDefaults(defineProps<{
  count?: number
}>(), {
  count: 6
})
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <USkeleton
      v-for="index in count"
      :key="index"
      class="h-40"
    />
  </div>
</template>
