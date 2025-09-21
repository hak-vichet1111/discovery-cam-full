import { useState, useEffect, useCallback } from 'react'
import { type Attraction, type Category } from '../types'
import { attractionApi } from '../api/attractions'

export const useAttractions = () => {
    const [attractions, setAttractions] = useState<Attraction[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchAttractions = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await attractionApi.getAll()
            setAttractions(data)
        } catch (err) {
            setError('Failed to load attractions')
            console.error('Error loading attractions:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchAttractions()
    }, [fetchAttractions])

    return { attractions, loading, error, refetch: fetchAttractions }
}

export const useAttraction = (id: number) => {
    const [attraction, setAttraction] = useState<Attraction | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchAttraction = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await attractionApi.getById(id)
            setAttraction(data)
        } catch (err) {
            setError('Failed to load attraction')
            console.error('Error loading attraction:', err)
        } finally {
            setLoading(false)
        }
    }, [id])

    useEffect(() => {
        if (id) {
            fetchAttraction()
        }
    }, [id, fetchAttraction])

    return { attraction, loading, error, refetch: fetchAttraction }
}

export const useSearch = (attractions: Attraction[]) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<Category>('all')

    const filteredAttractions = attractions.filter(attraction => {
        const matchesCategory = selectedCategory === 'all' || attraction.category === selectedCategory
        const matchesSearch = attraction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            attraction.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            attraction.description.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return {
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        filteredAttractions
    }
}

export const useDebounce = (value: string, delay: number) => {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => {
            clearTimeout(handler)
        }
    }, [value, delay])

    return debouncedValue
}
