const AnalyticsPanel = ({ data, analytics, warnings }) => {
  const calculateAnalytics = (content) => {
    const text = Object.values(content).flat().join(' ')
    const words = text.trim().split(/\\s+/).length
    const chars = text.length
    const readingTime = Math.ceil(words / 200) // 200 wpm

    return { words, chars, readingTime }
  }

  const stats = calculateAnalytics(data)
  
  const hasLengthWarning = stats.words > 700

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold mb-4">Content Analytics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.words}</div>
          <div className="text-sm text-gray-600">Words</div>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{stats.chars}</div>
          <div className="text-sm text-gray-600">Characters</div>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{stats.readingTime} min</div>
          <div className="text-sm text-gray-600">Reading Time</div>
        </div>
      </div>

      {hasLengthWarning && (
        <div className="p-4 bg-orange-100 border-l-4 border-orange-500 text-orange-800">
          ⚠️ Warning: Recommended resume length is 300-700 words (current: {stats.words})
        </div>
      )}

      {warnings.length > 0 && (
        <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
          <h4 className="font-semibold mb-2">Suggestions:</h4>
          <ul className="space-y-1 text-sm">
            {warnings.map((warning, i) => (
              <li key={i}>&bull; {warning}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default AnalyticsPanel

