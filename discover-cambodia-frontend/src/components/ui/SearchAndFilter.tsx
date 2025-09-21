import React from 'react'
import { Search, X } from 'lucide-react'
import { type Category } from '../../types'
import { CATEGORIES } from '../../constants'

interface SearchAndFilterProps {
    searchTerm: string
    onSearchChange: (term: string) => void
    selectedCategory: Category
    onCategoryChange: (category: Category) => void
    className?: string
}

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
    searchTerm,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    className = ''
}) => {
    return (
        <div className={`bg-white py-8 ${className}`}>
            <div className="container-max">
                <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                    {/* Search Bar */}
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search attractions..."
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambodia-red focus:border-transparent transition-all"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => onSearchChange('')}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category.value}
                                onClick={() => onCategoryChange(category.value as Category)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${selectedCategory === category.value
                                        ? 'bg-cambodia-red text-white shadow-cambodia'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SearchAndFilter
