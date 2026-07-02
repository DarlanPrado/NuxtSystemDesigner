import { flushPromises } from '@vue/test-utils'
import { useQueryClient } from '@tanstack/vue-query'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { usePosts } from '~/composables/posts/usePosts'

const { mockPosts, mockJsonPlaceholder } = vi.hoisted(() => ({
  mockPosts: [
    { id: 1, userId: 1, title: 'Hello World', body: 'lorem' },
    { id: 2, userId: 1, title: 'Vue is great', body: 'ipsum' }
  ],
  mockJsonPlaceholder: vi.fn()
}))

mockNuxtImport('$jsonPlaceholder', () => mockJsonPlaceholder)

async function mountComposable<T>(composable: () => T): Promise<T> {
  let result!: T

  const TestComponent = defineComponent({
    setup() {
      result = composable()
      return () => h('div')
    }
  })

  await mountSuspended(TestComponent)

  return result
}

describe('usePosts', () => {
  beforeEach(async () => {
    mockJsonPlaceholder.mockResolvedValue(mockPosts)

    await mountComposable(() => {
      useQueryClient().clear()
    })
  })

  it('queries.list.data contém todos os posts após resolver', async () => {
    const { queries, views } = await mountComposable(() => usePosts())

    await flushPromises()

    expect(queries.list.data.value).toHaveLength(2)
    expect(views.filteredPosts.value).toHaveLength(2)
  })

  it('ui.searchInput filtra views.filteredPosts', async () => {
    const { views, ui } = await mountComposable(() => usePosts())

    await flushPromises()
    ui.searchInput.value = 'vue'

    expect(views.filteredPosts.value).toHaveLength(1)
    expect(views.filteredPosts.value[0]?.title).toBe('Vue is great')
  })

  it('views.total reflete a contagem filtrada', async () => {
    const { views, ui } = await mountComposable(() => usePosts())

    await flushPromises()
    ui.searchInput.value = 'hello'

    expect(views.total.value).toBe(1)
  })

  it('meta.isLoading é true antes de resolver', async () => {
    mockJsonPlaceholder.mockImplementation(() => new Promise(() => {}))

    const { meta } = await mountComposable(() => usePosts())

    expect(meta.isLoading.value).toBe(true)
  })
})
