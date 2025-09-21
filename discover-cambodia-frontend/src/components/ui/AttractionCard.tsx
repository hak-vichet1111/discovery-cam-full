import React from 'react'
import { Star, MapPin, Building2, Mountain, Camera, Utensils } from 'lucide-react'
import { type Attraction } from '../../types'
import { getCategoryIcon, getCategoryColor, formatRating } from '../../utils'

interface AttractionCardProps {
    attraction: Attraction
    onClick?: () => void
    className?: string
}

const AttractionCard: React.FC<AttractionCardProps> = ({
    attraction,
    onClick,
    className = ''
}) => {
    const iconMap = {
        Building2,
        Mountain,
        Camera,
        Utensils,
        MapPin
    }

    const IconComponent = iconMap[getCategoryIcon(attraction.category) as keyof typeof iconMap]

    return (
        <div
            className={`card-hover ${className}`}
            onClick={onClick}
        >
            <div className="relative">
                <img
                    src={attraction.image_url || '/api/placeholder/400/300'}
                    alt={attraction.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                    loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <IconComponent className="w-5 h-5 text-gray-700" />
                </div>
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(attraction.category)}`}>
                    {attraction.category}
                </div>
            </div>

            <div className="space-y-3">
                <h4 className="text-xl font-display font-semibold text-gray-900 line-clamp-1">
                    {attraction.name}
                </h4>

                <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span className="text-sm truncate">{attraction.location}</span>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                    {attraction.description}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Star className="w-4 h-4 text-cambodia-gold fill-current" />
                        <span className="ml-1 text-sm font-medium text-gray-700">
                            {formatRating(attraction.rating)}
                        </span>
                    </div>
                    <button className="text-cambodia-red hover:text-primary-600 font-medium text-sm transition-colors">
                        Learn More →
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AttractionCard
