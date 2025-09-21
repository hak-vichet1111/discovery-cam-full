export const API_BASE_URL = 'http://localhost:8080/api'

export const CATEGORIES = [
    { value: 'all', label: 'All', icon: 'MapPin' },
    { value: 'temple', label: 'Temples', icon: 'Building2' },
    { value: 'nature', label: 'Nature', icon: 'Mountain' },
    { value: 'culture', label: 'Culture', icon: 'Camera' },
    { value: 'food', label: 'Food', icon: 'Utensils' },
] as const

export const NAVIGATION_ITEMS = [
    { name: 'Home', href: '/' },
    { name: 'Attractions', href: '/attractions' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
] as const

export const SOCIAL_LINKS = [
    { name: 'Facebook', href: '#', icon: 'Facebook' },
    { name: 'Instagram', href: '#', icon: 'Instagram' },
    { name: 'Twitter', href: '#', icon: 'Twitter' },
    { name: 'YouTube', href: '#', icon: 'Youtube' },
] as const

export const FEATURED_ATTRACTIONS = [
    'Angkor Wat',
    'Bayon Temple',
    'Koh Rong Island',
    'Phnom Penh Royal Palace',
] as const
