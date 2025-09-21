import React, { useState, useEffect } from 'react'
import { attractionApi } from '../api/attractions'
import { type Attraction } from '../types'

const ApiTest: React.FC = () => {
    const [status, setStatus] = useState<string>('Testing...')
    const [attractions, setAttractions] = useState<Attraction[]>([])

    useEffect(() => {
        const testConnection = async () => {
            try {
                const data = await attractionApi.getAll()
                setAttractions(data)
                setStatus(`✅ Connected! Found ${data.length} attractions`)
            } catch (error) {
                setStatus(`❌ Connection failed: ${error}`)
            }
        }

        testConnection()
    }, [])

    return (
        <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">API Connection Test</h3>
            <p className="text-sm text-gray-600 mb-4">{status}</p>
            {attractions.length > 0 && (
                <div className="text-xs text-gray-500">
                    <p>Sample attractions:</p>
                    <ul className="list-disc list-inside">
                        {attractions.slice(0, 3).map(attraction => (
                            <li key={attraction.id}>{attraction.name} - {attraction.location}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default ApiTest
