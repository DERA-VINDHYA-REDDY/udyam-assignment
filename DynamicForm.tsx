import React, { useState } from 'react'
import axios from 'axios'

interface Field { name: string; label: string; type: string; pattern?: string }

export default function DynamicForm({ schema }: { schema: any }) {
  const [step, setStep] = useState(1)
  const [values, setValues] = useState<Record<string,string>>({})
  const [errors, setErrors] = useState<Record<string,string>>({})

  const fieldsForStep: Field[] = step === 1 ? schema.step1.fields : schema.step2.fields

  function validateField(field: Field, val: string) {
    if (field.pattern) {
      const re = new RegExp(field.pattern)
      return re.test(val)
    }
    return val.trim().length > 0
  }

  function onChange(e: React.ChangeEvent<HTMLInputElement>){
    const {name, value} = e.target
    setValues(v => ({...v,[name]:value}))
    const f = [...schema.step1.fields,...schema.step2.fields].find((x:Field)=>x.name===name)
    if (f && f.pattern){
      setErrors(prev => ({...prev, [name]: validateField(f,value) ? '' : 'Invalid format'}))
    }
  }

  function next(){
    let ok = True
    let newErr: Record<string,string> = {}
    for (const f of fieldsForStep){
      const val = values[f.name] || ''
      if (!validateField(f,val)){
        ok = false
        newErr[f.name] = 'Invalid or required'
      }
    }
    setErrors(prev => ({...prev,...newErr}))
    if (ok){
      if (step === 1) setStep(2)
      else submit()
    }
  }

  async function submit(){
    try{
      const res = await axios.post(process.env.NEXT_PUBLIC_API_URL + '/submit', values)
      alert('Submitted: ' + JSON.stringify(res.data))
    }catch(err:any){
      alert('Submit failed: ' + err?.response?.data?.detail || err.message)
    }
  }

  return (
    <div>
      <form onSubmit={e=>{e.preventDefault(); next()}}>
        {fieldsForStep.map((f:Field)=> (
          <div key={f.name} className="mb-3">
            <label className="block text-sm font-medium">{f.label || f.name}</label>
            <input name={f.name} onChange={onChange} className="mt-1 block w-full p-2 border rounded" />
            {errors[f.name] && <p className="text-red-600 text-sm">{errors[f.name]}</p>}
          </div>
        ))}
        <div className="flex justify-between">
          {step>1 ? <button type="button" onClick={()=>setStep(s=>s-1)} className="px-4 py-2 border rounded">Back</button> : <div />}
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{step===1 ? 'Next' : 'Submit'}</button>
        </div>
      </form>
    </div>
  )
}
