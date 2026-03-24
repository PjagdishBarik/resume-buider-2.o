import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import AnalyticsPanel from './AnalyticsPanel'
import ResumePreview from './ResumePreview'

const ResumeBuilder = () => {
  const { register, handleSubmit, watch, setValue, getValues } = useForm()
  const [previewData, setPreviewData] = useState({})
  const [analytics, setAnalytics] = useState({})
  const [lastEdited, setLastEdited] = useState('')
  const [warnings, setWarnings] = useState([])

  const skills = watch('skills') || []

  useEffect(() => {
    const timer = setInterval(() => {
      setLastEdited(new Date().toLocaleString())
    }, 1000 * 60) // Update every min

    return () => clearInterval(timer)
  }, [])

  const onSubmit = async (data) => {
    try {
      const res = await axios.post('http://localhost:5000/api/resumes', data)
      console.log('Resume saved:', res.data.resumeId)
    } catch (err) {
      console.error(err)
    }
  }

  const addSkill = () => {
    const current = getValues('skills') || []
    setValue('skills', [...current, ''])
  }

  const removeSkill = (index) => {
    const current = getValues('skills') || []
    setValue('skills', current.filter((_, i) => i !== index))
  }

  const detectDuplicates = (list) => {
    const counts = {}
    list.forEach(skill => {
      if (skill.trim()) {
        counts[skill.toLowerCase()] = (counts[skill.toLowerCase()] || 0) + 1
      }
    })
    return Object.entries(counts).filter(([_, count]) => count > 1)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
      {/* Form Side */}
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Build Your Resume</h2>
        <p className="text-sm text-gray-500 mb-4">Last Edited: {lastEdited}</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Info */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input {...register('personal.name')} className="w-full p-3 border rounded-lg" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Email</label>
              <input type="email" {...register('personal.email')} className="w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label>Phone</label>
              <input {...register('personal.phone')} className="w-full p-3 border rounded-lg" />
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-sm font-medium mb-2">Skills</label>
            {skills.map((skill, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  {...register(`skills.${index}`)}
                  className="flex-1 p-3 border rounded-lg"
                  placeholder={`Skill ${index + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addSkill}
              className="text-blue-600 hover:underline"
            >
              + Add Skill
            </button>
            
            {/* Duplicate Warning */}
            {skills.length > 1 && detectDuplicates(skills).length > 0 && (
              <p className="mt-2 p-2 bg-yellow-100 text-yellow-800 rounded">
                ⚠️ Duplicate skills detected: {detectDuplicates(skills).map(([skill]) => skill).join(', ')}
              </p>
            )}
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">
            Save Resume & Generate PDF
          </button>
        </form>
      </div>

      {/* Preview + Analytics */}
      <div className="space-y-6">
        <ResumePreview data={previewData} />
        <AnalyticsPanel data={getValues()} analytics={analytics} warnings={warnings} />
      </div>
    </div>
  )
}

export default ResumeBuilder

