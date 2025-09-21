import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Play, Users, Award, Globe } from 'lucide-react'
import { useAttractions } from '../hooks'
import AttractionCard from '../components/ui/AttractionCard'
import { Loader } from 'lucide-react'

const HomePage: React.FC = () => {
    const { attractions, loading } = useAttractions()
    const featuredAttractions = attractions.slice(0, 4)

    const features = [
        {
            icon: MapPin,
            title: 'Curated Attractions',
            description: 'Hand-picked destinations showcasing Cambodia\'s best'
        },
        {
            icon: Users,
            title: 'Local Expertise',
            description: 'Insider knowledge from Cambodian locals and experts'
        },
        {
            icon: Award,
            title: 'Quality Assured',
            description: 'Verified attractions with authentic experiences'
        },
        {
            icon: Globe,
            title: 'Cultural Immersion',
            description: 'Deep dive into Cambodia\'s rich heritage and traditions'
        }
    ]

    return (
        <div className="min-h-screen gradient-bg">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-cambodia-red to-cambodia-blue text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="container-max relative z-10 text-center">
                    <h1 className="text-6xl font-display font-bold mb-6 animate-fade-in">
                        Discover Cambodia
                    </h1>
                    <p className="text-2xl mb-8 max-w-4xl mx-auto leading-relaxed animate-slide-up">
                        Explore the Kingdom of Wonder through ancient temples, pristine beaches,
                        vibrant culture, and delicious cuisine
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
                        <Link to="/attractions" className="btn-primary bg-white text-cambodia-red hover:bg-gray-100">
                            Explore Attractions
                        </Link>
                        <button className="btn-outline border-white text-white hover:bg-white hover:text-cambodia-red">
                            <Play className="w-5 h-5 mr-2" />
                            Watch Video
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="container-max">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Why Choose Discover Cambodia?
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We're passionate about showcasing the authentic beauty and culture of Cambodia
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={feature.title} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="w-16 h-16 bg-cambodia-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <feature.icon className="w-8 h-8 text-cambodia-red" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Attractions */}
            <section className="py-16">
                <div className="container-max">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                                Featured Attractions
                            </h2>
                            <p className="text-lg text-gray-600">
                                Discover Cambodia's most iconic destinations
                            </p>
                        </div>
                        <Link to="/attractions" className="btn-outline flex items-center">
                            View All
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-16">
                            <Loader className="w-8 h-8 animate-spin text-cambodia-red" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {featuredAttractions.map((attraction, index) => (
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

            {/* Stats Section */}
            <section className="py-16 bg-gradient-to-r from-cambodia-red to-cambodia-blue text-white">
                <div className="container-max">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="animate-fade-in">
                            <div className="text-4xl font-display font-bold mb-2">50+</div>
                            <div className="text-lg opacity-90">Attractions</div>
                        </div>
                        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="text-4xl font-display font-bold mb-2">1M+</div>
                            <div className="text-lg opacity-90">Visitors</div>
                        </div>
                        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="text-4xl font-display font-bold mb-2">10+</div>
                            <div className="text-lg opacity-90">Years</div>
                        </div>
                        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <div className="text-4xl font-display font-bold mb-2">15+</div>
                            <div className="text-lg opacity-90">Awards</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
                <div className="container-max text-center">
                    <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                        Ready to Explore Cambodia?
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Join thousands of travelers who have discovered the magic of Cambodia.
                        Start planning your adventure today.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/attractions" className="btn-primary">
                            Start Exploring
                        </Link>
                        <Link to="/about" className="btn-outline">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
