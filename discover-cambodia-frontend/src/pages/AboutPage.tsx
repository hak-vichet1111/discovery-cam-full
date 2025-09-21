import React from 'react'
import { MapPin, Users, Calendar, Award, Heart } from 'lucide-react'

const AboutPage: React.FC = () => {
    const stats = [
        { icon: MapPin, label: 'Attractions', value: '50+' },
        { icon: Users, label: 'Visitors', value: '1M+' },
        { icon: Calendar, label: 'Years', value: '10+' },
        { icon: Award, label: 'Awards', value: '15+' },
    ]

    return (
        <div className="min-h-screen gradient-bg">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-cambodia-red to-cambodia-blue text-white py-20">
                <div className="container-max text-center">
                    <h1 className="text-5xl font-display font-bold mb-6 animate-fade-in">
                        About Discover Cambodia
                    </h1>
                    <p className="text-xl max-w-3xl mx-auto leading-relaxed animate-slide-up">
                        We are passionate about showcasing the beauty, culture, and heritage of Cambodia.
                        Our mission is to help travelers discover the Kingdom of Wonder through authentic experiences.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container-max">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={stat.label} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="w-16 h-16 bg-cambodia-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <stat.icon className="w-8 h-8 text-cambodia-red" />
                                </div>
                                <div className="text-3xl font-display font-bold text-gray-900 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16">
                <div className="container-max">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-slide-up">
                            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                                Our Mission
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                To promote sustainable tourism in Cambodia while preserving its rich cultural heritage.
                                We believe in responsible travel that benefits local communities and protects the environment.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <Heart className="w-6 h-6 text-cambodia-red mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Cultural Preservation</h3>
                                        <p className="text-gray-600">Supporting local communities and preserving traditional practices.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <MapPin className="w-6 h-6 text-cambodia-blue mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Authentic Experiences</h3>
                                        <p className="text-gray-600">Connecting travelers with genuine Cambodian culture and traditions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="animate-fade-in">
                            <img
                                src="https://images.unsplash.com/photo-1548013146-72479768bada?w=600"
                                alt="Cambodian temple"
                                className="w-full h-96 object-cover rounded-xl shadow-cambodia-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 bg-white">
                <div className="container-max">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Our Team
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Meet the passionate individuals who make Discover Cambodia possible.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Sophea Chen', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300' },
                            { name: 'Ratanak Kim', role: 'Cultural Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' },
                            { name: 'Srey Mao', role: 'Community Manager', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300' },
                        ].map((member, index) => (
                            <div key={member.name} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
                                />
                                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-cambodia-red font-medium">
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-cambodia-red to-cambodia-blue text-white">
                <div className="container-max text-center">
                    <h2 className="text-4xl font-display font-bold mb-6">
                        Ready to Discover Cambodia?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Join thousands of travelers who have discovered the magic of Cambodia with us.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="btn-primary bg-white text-cambodia-red hover:bg-gray-100">
                            Explore Attractions
                        </button>
                        <button className="btn-outline border-white text-white hover:bg-white hover:text-cambodia-red">
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
