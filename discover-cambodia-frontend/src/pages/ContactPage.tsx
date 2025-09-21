import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { type ContactForm } from '../types'

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState<ContactForm>({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitted(true)
            setFormData({ name: '', email: '', subject: '', message: '' })
        }, 1000)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev: ContactForm) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    if (isSubmitted) {
        return (
            <div className="min-h-screen gradient-bg flex items-center justify-center">
                <div className="container-max text-center">
                    <div className="card max-w-md mx-auto">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
                            Message Sent!
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Thank you for contacting us. We'll get back to you within 24 hours.
                        </p>
                        <button
                            onClick={() => setIsSubmitted(false)}
                            className="btn-primary"
                        >
                            Send Another Message
                        </button>
                    </div>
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
                        Contact Us
                    </h1>
                    <p className="text-xl max-w-3xl mx-auto leading-relaxed animate-slide-up">
                        Have questions about Cambodia? Need help planning your trip?
                        We're here to help you discover the Kingdom of Wonder.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16">
                <div className="container-max">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="animate-slide-up">
                            <div className="card">
                                <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                                    Send us a Message
                                </h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambodia-red focus:border-transparent"
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambodia-red focus:border-transparent"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambodia-red focus:border-transparent"
                                            placeholder="What's this about?"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cambodia-red focus:border-transparent resize-none"
                                            placeholder="Tell us more about your inquiry..."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn-primary w-full flex items-center justify-center"
                                    >
                                        <Send className="w-5 h-5 mr-2" />
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="animate-fade-in">
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                                        Get in Touch
                                    </h2>
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        We're here to help you plan the perfect Cambodian adventure.
                                        Whether you're looking for temple tours, cultural experiences,
                                        or local recommendations, our team is ready to assist.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-cambodia-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-6 h-6 text-cambodia-red" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Email Us</h3>
                                            <p className="text-gray-600">info@discovercambodia.com</p>
                                            <p className="text-gray-600">support@discovercambodia.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-cambodia-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-6 h-6 text-cambodia-blue" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Call Us</h3>
                                            <p className="text-gray-600">+855 23 123 456</p>
                                            <p className="text-gray-600">+855 23 123 457</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-cambodia-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-6 h-6 text-cambodia-gold" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">Visit Us</h3>
                                            <p className="text-gray-600">123 Street 271</p>
                                            <p className="text-gray-600">Phnom Penh, Cambodia</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card bg-gradient-to-r from-cambodia-red/5 to-cambodia-blue/5">
                                    <h3 className="font-display font-bold text-gray-900 mb-3">
                                        Office Hours
                                    </h3>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex justify-between">
                                            <span>Monday - Friday</span>
                                            <span>9:00 AM - 6:00 PM</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Saturday</span>
                                            <span>9:00 AM - 4:00 PM</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Sunday</span>
                                            <span>Closed</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ContactPage
