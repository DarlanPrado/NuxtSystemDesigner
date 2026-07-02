import type { Post } from '~/types/post'
import { buildFeatureMeta } from '~/utils/composableResult'

export function usePosts() {
  const searchInput = ref('')

  const query = useQuery({
    queryKey: ['posts'],
    queryFn: () => $jsonPlaceholder<Post[]>('/posts')
  })

  const filteredPosts = computed(() => {
    if (!searchInput.value || !query.data.value) {
      return query.data.value ?? []
    }

    const term = searchInput.value.toLowerCase()

    return query.data.value.filter(post =>
      post.title.toLowerCase().includes(term) || post.body.toLowerCase().includes(term)
    )
  })

  const total = computed(() => filteredPosts.value.length)

  return {
    queries: {
      list: query
    },
    views: {
      filteredPosts,
      total
    },
    mutations: {},
    ui: {
      searchInput
    },
    actions: {
      refresh: query.refetch
    },
    meta: buildFeatureMeta(query, [])
  }
}
