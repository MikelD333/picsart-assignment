import type { LoaderFunctionArgs } from 'react-router-dom'
import { pexelsClient } from '@/shared/api'

export const viewLoader = async ({ params: { id } }: LoaderFunctionArgs<{ id?: string }>) => {
  if (!id) return

  const res = await pexelsClient.photo(id)
  return res
}
