export interface PageResult<T> {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number
): PageResult<T> {
  const totalItems = items.length
  const totalPages = Math.ceil(totalItems / pageSize)

  const start = (page - 1) * pageSize
  const end = start + pageSize

  return {
    items: items.slice(start, end),
    page,
    pageSize,
    totalItems,
    totalPages
  }
}

export function clampPage(
  page: number,
  totalPages: number
): number {
  return Math.max(1, Math.min(page, totalPages))
}