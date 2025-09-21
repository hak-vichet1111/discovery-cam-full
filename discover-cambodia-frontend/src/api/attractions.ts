import axios from 'axios'
import { type Attraction, type ApiResponse } from '../types'

const API_BASE_URL = 'http://localhost:8080/api'

export const attractionApi = {
    // Get all attractions
    getAll: async (): Promise<Attraction[]> => {
        const response = await axios.get<ApiResponse<Attraction>>(`${API_BASE_URL}/attractions`)
        return response.data.attractions || []
    },

    // Get attraction by ID
    getById: async (id: number): Promise<Attraction> => {
        const response = await axios.get<ApiResponse<Attraction>>(`${API_BASE_URL}/attractions/${id}`)
        return response.data.attraction!
    },

    // Get attractions by category
    getByCategory: async (category: string): Promise<Attraction[]> => {
        const response = await axios.get<ApiResponse<Attraction>>(`${API_BASE_URL}/attractions/category/${category}`)
        return response.data.attractions || []
    },

    // Search attractions
    search: async (query: string): Promise<Attraction[]> => {
        const response = await axios.get<ApiResponse<Attraction>>(`${API_BASE_URL}/attractions/search?q=${encodeURIComponent(query)}`)
        return response.data.attractions || []
    },

    // Create new attraction
    create: async (attraction: Omit<Attraction, 'id' | 'created_at' | 'updated_at'>): Promise<number> => {
        const response = await axios.post<{ id: number }>(`${API_BASE_URL}/attractions`, attraction)
        return response.data.id
    },

    // Update attraction
    update: async (id: number, updates: Partial<Attraction>): Promise<void> => {
        await axios.put(`${API_BASE_URL}/attractions/${id}`, updates)
    },

    // Delete attraction
    delete: async (id: number): Promise<void> => {
        await axios.delete(`${API_BASE_URL}/attractions/${id}`)
    }
}

export default attractionApi
