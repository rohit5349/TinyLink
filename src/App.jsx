import { useState, useEffect } from 'react'
import axios from 'axios'
import LinkForm from './components/LinkForm'
import LinkList from './components/LinkList'
import StatsModal from './components/StatsModal'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function App() {
  const [links, setLinks] = useState([])
  const [selectedLink, setSelectedLink] = useState(null)
  const [showStats, setShowStats] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    try {
      const response = await axios.get(`${API_URL}/links`)
      setLinks(response.data)
    } catch (error) {
      console.error('Error fetching links:', error)
    }
  }

  const handleCreateLink = async (url, customCode) => {
    try {
      setError('')
      setSuccess('')
      const response = await axios.post(`${API_URL}/links`, { url, customCode })
      setSuccess('Short link created successfully!')
      await fetchLinks()
      return response.data
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create short link'
      setError(errorMessage)
      throw error
    }
  }

  const handleViewStats = async (shortCode) => {
    try {
      const response = await axios.get(`${API_URL}/links/${shortCode}/stats`)
      setSelectedLink(response.data)
      setShowStats(true)
    } catch (error) {
      setError('Failed to fetch statistics')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-indigo-600 mb-2">TinyLink</h1>
          <p className="text-gray-600 text-lg">Shorten your URLs with ease</p>
        </header>

        {error && (
          <div className="max-w-2xl mx-auto mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{error}</span>
            <button
              className="absolute top-0 bottom-0 right-0 px-4 py-3"
              onClick={() => setError('')}
            >
              <span className="text-red-700">×</span>
            </button>
          </div>
        )}

        {success && (
          <div className="max-w-2xl mx-auto mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{success}</span>
            <button
              className="absolute top-0 bottom-0 right-0 px-4 py-3"
              onClick={() => setSuccess('')}
            >
              <span className="text-green-700">×</span>
            </button>
          </div>
        )}

        <LinkForm onCreateLink={handleCreateLink} />

        <LinkList
          links={links}
          onViewStats={handleViewStats}
          onRefresh={fetchLinks}
        />

        {showStats && selectedLink && (
          <StatsModal
            link={selectedLink}
            onClose={() => {
              setShowStats(false)
              setSelectedLink(null)
            }}
            onRefresh={fetchLinks}
          />
        )}
      </div>
    </div>
  )
}

export default App

