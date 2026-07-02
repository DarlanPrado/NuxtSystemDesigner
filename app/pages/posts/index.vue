<script setup lang="ts">
import { usePosts } from '~/composables/posts/usePosts'

const { views, ui, actions, meta } = usePosts()
const { filteredPosts, total } = views
const { searchInput } = ui

async function handleRefresh() {
  await actions.refresh()
}
</script>

<template>
  <div class="space-y-6">
    <PostsPageHeader :total="total" />

    <PostsSearchInput v-model="searchInput" />

    <PostsErrorAlert
      v-if="meta.isError"
      @retry="handleRefresh"
    />

    <PostsLoadingSkeleton v-if="meta.isLoading" />

    <PostsGrid
      v-else
      :posts="filteredPosts"
    />

    <PostsEmptyState
      v-if="!meta.isLoading && !meta.isError && filteredPosts.length === 0"
    />
  </div>
</template>
