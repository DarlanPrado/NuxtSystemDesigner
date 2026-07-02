import type { UseMutationReturnType, UseQueryReturnType } from '@tanstack/vue-query'
import type { ComputedRef, Ref } from 'vue'

export type ComposableMutation<
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = unknown
> = {
  execute: UseMutationReturnType<TData, TError, TVariables, TContext>['mutateAsync']
  isPending: Ref<boolean>
  isError: Ref<boolean>
  error: Ref<TError | null>
  reset: () => void
}

type FeatureMeta = {
  isLoading: ComputedRef<boolean>
  isFetching: ComputedRef<boolean>
  isError: ComputedRef<boolean>
  isMutating: ComputedRef<boolean>
  isBusy: ComputedRef<boolean>
}

export function toComposableMutation<TData, TError, TVariables, TContext>(
  mutation: UseMutationReturnType<TData, TError, TVariables, TContext>
): ComposableMutation<TData, TError, TVariables, TContext> {
  return {
    execute: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    reset: mutation.reset
  }
}

export function buildFeatureMeta(
  query: UseQueryReturnType<unknown, unknown>,
  mutations: ComposableMutation[] = []
): FeatureMeta {
  return {
    isLoading: computed(() => query.isLoading.value),
    isFetching: computed(() => query.isFetching.value),
    isError: computed(() => query.isError.value),
    isMutating: computed(() => mutations.some(m => m.isPending.value)),
    isBusy: computed(() => query.isFetching.value || mutations.some(m => m.isPending.value))
  }
}

export function buildFeatureMetaFromQueries(
  queries: UseQueryReturnType<unknown, unknown>[],
  mutations: ComposableMutation[] = []
): FeatureMeta {
  return {
    isLoading: computed(() => queries.some(q => q.isLoading.value)),
    isFetching: computed(() => queries.some(q => q.isFetching.value)),
    isError: computed(() => queries.some(q => q.isError.value)),
    isMutating: computed(() => mutations.some(m => m.isPending.value)),
    isBusy: computed(() =>
      queries.some(q => q.isFetching.value) || mutations.some(m => m.isPending.value)
    )
  }
}
