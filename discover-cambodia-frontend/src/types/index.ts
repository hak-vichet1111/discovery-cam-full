export interface Attraction {
    id: number
    name: string
    location: string
    description: string
    image_url: string
    rating: number
    category: 'temple' | 'nature' | 'culture' | 'food'
    created_at: string
    updated_at: string
}

export interface ApiResponse<T> {
    attractions?: T[]
    attraction?: T
    message?: string
    error?: string
}

export interface CreateAttractionRequest {
    name: string
    location: string
    description: string
    image_url?: string
    rating?: number
    category: 'temple' | 'nature' | 'culture' | 'food'
}

export interface UpdateAttractionRequest {
    name?: string
    location?: string
    description?: string
    image_url?: string
    rating?: number
    category?: 'temple' | 'nature' | 'culture' | 'food'
}

export type Category = 'all' | 'temple' | 'nature' | 'culture' | 'food'

export interface NavigationItem {
    name: string
    href: string
    icon?: React.ComponentType<{ className?: string }>
}

export interface ContactForm {
    name: string
    email: string
    subject: string
    message: string
}
