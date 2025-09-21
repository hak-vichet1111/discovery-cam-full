import React from 'react'
import { useAttractions, useSearch } from '../hooks'
import SearchAndFilter from '../components/ui/SearchAndFilter'
import AttractionCard from '../components/ui/AttractionCard'
import { Loader, AlertCircle } from 'lucide-react'

const AttractionsPage: React.FC = () => {
    const { attractions, loading, error, refetch } = useAttractions()
    const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, filteredAttractions } = useSearch(attractions)

    if (loading) {
        return (
            <div className="min-h-screen gradient-bg flex items-center justify-center">
                <div className="text-center">
                    <Loader className="w-12 h-12 animate-spin text-cambodia-red mx-auto mb-4" />
                    <p className="text-gray-600">Loading attractions...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen gradient-bg flex items-center justify-center">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-red-600 mb-4">{error}</p>
                    <button onClick={refetch} className="btn-primary">
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen gradient-bg">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-cambodia-red to-cambodia-blue text-white py-20">
                <div className="container-max text-center">
                    <h1 className="text-5xl font-display font-bold mb-6 animate-fade-in">
                        Discover Cambodia
                    </h1>
                    <p className="text-xl max-w-3xl mx-auto leading-relaxed animate-slide-up">
                        Explore the Kingdom of Wonder through our curated collection of attractions,
                        from ancient temples to pristine beaches and vibrant culture.
                    </p>
                </div>
            </section>

            {/* Search and Filter */}
            <SearchAndFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />

            {/* Attractions Grid */}
            <section className="py-16">
                <div className="container-max">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-display font-bold text-gray-900">
                            {selectedCategory === 'all' ? 'All Attractions' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Attractions`}
                        </h2>
                        <p className="text-gray-600">
                            {filteredAttractions.length} attraction{filteredAttractions.length !== 1 ? 's' : ''} found
                        </p>
                    </div>

                    {filteredAttractions.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <AlertCircle className="w-12 h-12 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                No attractions found
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Try adjusting your search terms or category filter.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchTerm('')
                                    setSelectedCategory('all')
                                }}
                                className="btn-outline"
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {filteredAttractions.map((attraction, index) => (
                                <div
                                    key={attraction.id}
                                    className="animate-fade-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <AttractionCard attraction={attraction} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
                <div className="container-max text-center">
                    <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                        Can't Find What You're Looking For?
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Our team is constantly adding new attractions and experiences.
                        Contact us if you have specific interests or need personalized recommendations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="btn-primary">
                            Contact Us
                        </button>
                        <button className="btn-outline">
                            Suggest an Attraction
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AttractionsPage
