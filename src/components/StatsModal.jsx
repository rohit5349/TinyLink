function StatsModal({ link, onClose, onRefresh }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Link Statistics</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Short Code</label>
            <div className="flex items-center gap-2">
              <code className="flex-1 px-3 py-2 bg-gray-100 rounded text-sm font-mono">
                {link.shortCode}
              </code>
              <button
                onClick={() => copyToClipboard(link.shortUrl)}
                className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
              >
                Copy URL
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Original URL</label>
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 bg-gray-100 rounded text-sm text-blue-600 hover:underline break-all"
            >
              {link.originalUrl}
            </a>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Clicks</label>
            <div className="px-3 py-2 bg-indigo-50 rounded">
              <span className="text-2xl font-bold text-indigo-600">{link.clickCount}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Created At</label>
            <div className="px-3 py-2 bg-gray-100 rounded text-sm">
              {formatDate(link.createdAt)}
            </div>
          </div>

          <div className="pt-4 border-t">
            <button
              onClick={() => {
                onRefresh()
                onClose()
              }}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Refresh Stats
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsModal

