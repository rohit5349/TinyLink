import { useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function LinkList({ links, onViewStats, onRefresh }) {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (links.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <p className="text-gray-500">No links created yet. Create your first short link above!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Your Links</h2>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Refresh
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Short Code</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Original URL</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Clicks</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Created</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {links.map((link, index) => (
                <tr key={link.shortCode} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono text-indigo-600">{link.shortCode}</code>
                      <button
                        onClick={() => copyToClipboard(link.shortUrl, index)}
                        className="text-xs text-gray-500 hover:text-indigo-600"
                        title="Copy short URL"
                      >
                        {copiedIndex === index ? '✓ Copied' : '📋'}
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <a
                      href={link.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline truncate max-w-xs block"
                    >
                      {link.originalUrl}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-medium">{link.clickCount}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {formatDate(link.createdAt)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onViewStats(link.shortCode)}
                      className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 transition-colors text-sm"
                    >
                      Stats
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default LinkList

