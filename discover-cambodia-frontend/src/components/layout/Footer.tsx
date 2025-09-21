import React from 'react'
import { MapPin, Mail, Phone } from 'lucide-react'
import { SOCIAL_LINKS } from '../../constants'

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="container-max section-padding">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-cambodia-red to-cambodia-blue rounded-lg flex items-center justify-center">
                                <MapPin className="w-5 h-5 text-white" />
                            </div>
                            <h4 className="text-xl font-display font-bold">Discover Cambodia</h4>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Explore the beauty and culture of Cambodia. Discover ancient temples,
                            pristine beaches, vibrant culture, and delicious cuisine.
                        </p>
                        <div className="flex space-x-4">
                            {SOCIAL_LINKS.map((social: any) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-cambodia-red transition-colors"
                                >
                                    <span className="text-xs">{social.name[0]}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h5 className="font-display font-semibold text-lg">Quick Links</h5>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                            <li><a href="/attractions" className="text-gray-400 hover:text-white transition-colors">Attractions</a></li>
                            <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Cambodia</a></li>
                            <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h5 className="font-display font-semibold text-lg">Explore</h5>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/attractions?category=temple" className="text-gray-400 hover:text-white transition-colors">Temples</a></li>
                            <li><a href="/attractions?category=nature" className="text-gray-400 hover:text-white transition-colors">Nature</a></li>
                            <li><a href="/attractions?category=culture" className="text-gray-400 hover:text-white transition-colors">Culture</a></li>
                            <li><a href="/attractions?category=food" className="text-gray-400 hover:text-white transition-colors">Food</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h5 className="font-display font-semibold text-lg">Contact Info</h5>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center space-x-3 text-gray-400">
                                <Mail className="w-4 h-4" />
                                <span>info@discovercambodia.com</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-400">
                                <Phone className="w-4 h-4" />
                                <span>+855 23 123 456</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-400">
                                <MapPin className="w-4 h-4" />
                                <span>Phnom Penh, Cambodia</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        © 2024 Discover Cambodia. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
