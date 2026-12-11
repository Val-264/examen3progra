import { api } from '../../../conf/Api'
import type { CategoryResponse } from '../types'

export async function getCategories(page: number, limit: number): Promise<CategoryResponse> {
  const { data } = await api.get<CategoryResponse>('/categories', {
    params: { page, limit },
  })

  return data
}
