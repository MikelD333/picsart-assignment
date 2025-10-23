import type { TPhoto } from '../types'

type TResponse = {
  page: number
  per_page: number
  next_page: string
  total_results: number
}

type TPhotosResponse = TResponse & {
  photos: TPhoto[]
}

type TPaginationProps = {
  page?: number
  perPage?: number
}

type TSearchProps = TPaginationProps & {
  query: string
}

type PexelsClient = {
  search: (props: TSearchProps) => Promise<TPhotosResponse>
  curated: (props: TPaginationProps) => Promise<TPhotosResponse>
  photo: (id: string) => Promise<TPhoto>
}

const BASE = import.meta.env.VITE_BASE_API_URL
const API_KEY = import.meta.env.VITE_API_KEY

const createPexelsClient = (apiKey: string): PexelsClient => {
  const headers = {
    Authorization: apiKey,
  }

  const get = async (endpoint: string, params?: Record<string, string | number>) => {
    const url = new URL(`${BASE}${endpoint}`)
    if (params) {
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)))
    }

    const res = await fetch(url.toString(), { headers })
    if (!res.ok) {
      throw new Error(`Pexels API error ${res.status}`)
    }

    return res.json()
  }

  return {
    search: ({ query, page = 1, perPage = 30 }) =>
      get('/search', { query, page, per_page: perPage }),
    curated: ({ page = 1, perPage = 30 }) =>
      get('/curated', { page, per_page: perPage }),
    photo: (id) => get(`/photos/${id}`),
  }
}

export const pexelsClient = createPexelsClient(API_KEY)
