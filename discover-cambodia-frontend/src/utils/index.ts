export const formatRating = (rating: number): string => {
    return rating.toFixed(1)
}

export const getCategoryIcon = (category: string): string => {
    switch (category) {
        case 'temple': return 'Building2'
        case 'nature': return 'Mountain'
        case 'culture': return 'Camera'
        case 'food': return 'Utensils'
        default: return 'MapPin'
    }
}

export const getCategoryColor = (category: string): string => {
    switch (category) {
        case 'temple': return 'text-purple-600 bg-purple-100'
        case 'nature': return 'text-green-600 bg-green-100'
        case 'culture': return 'text-blue-600 bg-blue-100'
        case 'food': return 'text-orange-600 bg-orange-100'
        default: return 'text-gray-600 bg-gray-100'
    }
}

export const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
}

export const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
}

export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: ReturnType<typeof setTimeout>
    return (...args: Parameters<T>) => {
        clearTimeout(timeout)
        timeout = setTimeout(() => func(...args), wait)
    }
}

export const generateSlug = (text: string): string => {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
}
