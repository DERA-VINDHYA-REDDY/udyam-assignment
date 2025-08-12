export default function ProgressTracker({ totalSteps, currentStep }:{ totalSteps:number, currentStep:number }){
  const pct = Math.round((currentStep/totalSteps)*100)
  return (
    <div className="mb-4">
      <div className="w-full bg-gray-200 rounded h-2">
        <div style={{width:`${pct}%`}} className="h-2 bg-green-500 rounded"></div>
      </div>
      <p className="text-sm mt-1">Step {currentStep} of {totalSteps}</p>
    </div>
  )
}
