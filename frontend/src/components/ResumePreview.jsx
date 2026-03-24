// Placeholder PDF Preview - Use @react-pdf/renderer for real impl
const ResumePreview = ({ data }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg h-96 flex items-center justify-center border-2 border-dashed border-gray-300">
      <div className="text-center text-gray-500">
        <h3 className="text-xl font-bold mb-2">Live Resume Preview</h3>
        <p>PDF Preview will appear here (2-3 pages formatted)</p>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg font-mono text-sm">
          Name: {data?.personal?.name || 'John Doe'}<br/>
          Skills: {data?.skills?.join(', ') || 'Loading...'}
        </div>
      </div>
    </div>
  )
}

export default ResumePreview

