import { useEffect, useState } from 'react'
import DynamicForm from '../components/DynamicForm'
import ProgressTracker from '../components/ProgressTracker'

export default function Home() {
  const [schema, setSchema] = useState<any>(null)
  useEffect(() => {
    fetch('/schema_output.json')
      .then(r => r.json())
      .then(setSchema)
  }, [])

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Udyam Registration — Steps 1 & 2 (Demo)</h1>
      {schema ? (
        <div className="bg-white p-4 rounded shadow">
          <ProgressTracker totalSteps={2} currentStep={1} />
          <DynamicForm schema={schema} />
        </div>
      ) : (
        <p>Loading schema...</p>
      )}
    </main>
  )
}
