import { useCallback, useEffect, useMemo, useState } from 'react'
import { pexelsClient } from '@/shared/api'
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue'
import type { TPhoto } from '@/shared/types'

type Mode = 'curated' | 'search'

export const useLoadGallery = () => {
  const [photos, setPhotos] = useState<TPhoto[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [mode, setMode] = useState<Mode>('curated')

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 400)

  const [loadingMore, setLoadingMore] = useState(false)
  const [loadingSearch, setLoadingSearch] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadCuratedPage = useCallback(async (nextPage: number, replace = false) => {
    try {
      const res = await pexelsClient.curated({ page: nextPage, perPage: 72 })

      if ('error' in res) return

      setPhotos(prev => replace ? res.photos : [...prev, ...res.photos])
      setPage(nextPage + 1)
      setTotal(res.total_results)
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message)
        return
      }

      setError(String(error))
    }
  }, [])

  const loadSearchPage = useCallback(async (query: string, nextPage: number, replace = false) => {
    try {
      const res = await pexelsClient.search({ query, page: nextPage, perPage: 72 })

      if ('error' in res) return

      setPhotos(prev => replace ? res.photos : [...prev, ...res.photos])
      setPage(nextPage + 1)
      setTotal(res.total_results)
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message)
        return
      }

      setError(String(error))
    }
  }, [])

  useEffect(() => {
    setError(null)

    if (debouncedSearch.trim().length === 0) {
      setMode('curated')

      setLoadingSearch(false)
      setLoadingMore(true)
      loadCuratedPage(1, true).finally(() => setLoadingMore(false))

      return
    }

    setMode('search')

    setLoadingSearch(true)
    loadSearchPage(debouncedSearch, 1, true).finally(() => setLoadingSearch(false))
  }, [debouncedSearch, loadCuratedPage, loadSearchPage])

  const loadMore = useCallback(async () => {
    setError(null)
    setLoadingMore(true)

    try {
      if (mode === 'curated') {
        await loadCuratedPage(page, false)
        return
      }

      await loadSearchPage(debouncedSearch, page, false)
    } finally {
      setLoadingMore(false)
    }
  }, [mode, page, loadCuratedPage, loadSearchPage, debouncedSearch])

  const onChangeSearch = useCallback((value: string) => {
    setSearch(value)
  }, [])

  const isLoading = useMemo(() => loadingMore || loadingSearch, [loadingMore, loadingSearch])

  return {
    photos,
    search,
    onChangeSearch,
    loadMore,
    isLoading,
    error,
    total,
  }
}
