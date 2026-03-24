import { lazy, Suspense } from 'react'
import ResumeBuilder from './components/ResumeBuilder.jsx'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Resume Builder</h1>
        <ResumeBuilder />
      </div>
    </div>
  )
}

export default App

