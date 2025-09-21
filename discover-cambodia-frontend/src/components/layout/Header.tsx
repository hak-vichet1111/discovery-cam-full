import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Menu, X, Heart, Search } from 'lucide-react'
import { NAVIGATION_ITEMS } from '../../constants'

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const location = useLocation()

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="container-max section-padding">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 bg-gradient-to-r from-cambodia-red to-cambodia-blue rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-display font-bold text-gradient">Discover Cambodia</h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {NAVIGATION_ITEMS.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`font-medium transition-colors hover:text-cambodia-red ${location.pathname === item.href
                                        ? 'text-cambodia-red'
                                        : 'text-gray-700'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Action Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button className="p-2 text-gray-600 hover:text-cambodia-red transition-colors">
                            <Heart className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-cambodia-red transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:text-cambodia-red transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4 pt-4">
                            {NAVIGATION_ITEMS.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`font-medium transition-colors hover:text-cambodia-red ${location.pathname === item.href
                                            ? 'text-cambodia-red'
                                            : 'text-gray-700'
                                        }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header
