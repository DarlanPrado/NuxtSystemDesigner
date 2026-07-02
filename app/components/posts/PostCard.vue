<script setup lang="ts">
import type { Post } from '~/types/post'

defineProps<{
  post: Post
}>()
</script>

<template>
  <UPageCard
    :title="post.title"
    :description="post.body"
    icon="i-lucide-file-text"
    variant="subtle"
  >
    <template #footer>
      <p class="text-xs text-muted">
        Post #{{ post.id }} · Usuário {{ post.userId }}
      </p>
    </template>
  </UPageCard>
</template>
