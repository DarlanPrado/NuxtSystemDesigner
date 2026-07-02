<script setup lang="ts">
import type { Post } from '~/types/post'

defineProps<{
  posts: Post[]
}>()
</script>

<template>
  <UPageGrid class="lg:grid-cols-3">
    <PostCard
      v-for="post in posts"
      :key="post.id"
      :post="post"
    />
  </UPageGrid>
</template>
