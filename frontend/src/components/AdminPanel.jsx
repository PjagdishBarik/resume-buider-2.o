const AdminPanel = () => {
  const [resumes, setResumes] = useState([])
  const [toggles, setToggles] = useState({
    download: true,
    email: true,
    whatsapp: true,
    password: true
  })

  const loadResumes = async () => {
    const res = await axios.get('/api/resumes')
    setResumes(res.data)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl mb-4">Feature Toggles</h2>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(toggles).map(([key, value]) => (
            <label key={key} className="flex items-center">
              <input type="checkbox" checked={value} className="mr-2" />
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl mb-4">Resumes ({resumes.length})</h2>
        <div className="overflow-auto">
          <table className="w-full border-collapse border">
            <thead>
              <tr>
                <th className="border p-2">ID</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Downloads</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {resumes.map(r => (
                <tr key={r.resumeId}>
                  <td className="border p-2">{r.resumeId}</td>
                  <td className="border p-2">{r.userData.personal.name}</td>
                  <td className="border p-2">{r.downloadCount}</td>
                  <td className="border p-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded mr-2">Edit</button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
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

export default AdminPanel

