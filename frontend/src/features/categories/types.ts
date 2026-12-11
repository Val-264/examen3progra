
export interface Category {
    id: number
    name: string
    description: string
}

export interface CategoryResponse {
    data: Category[]
    page: number
    limit: number
    count: number
    totalPages: number;
}