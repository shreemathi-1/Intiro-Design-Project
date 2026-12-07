import { useState, type FormEvent } from 'react'

const fields = [
  ['Name', 'First Name & Last', 'text'],
  ['Company Name', 'Name', 'text'],
  ['Email', 'Enter Email', 'email'],
  ['Phone', 'Enter Phone Number', 'tel'],
  ['Project Type', 'Choose One', 'select'],
  ['Location', 'Enter Location', 'text'],
] as const
const types = ['Residential', 'Hospitality', 'Commercial', 'Other']

export default function InquiryForm() {
  const [status, setStatus] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const entries = Array.from(new FormData(event.currentTarget))
    const body = entries.map(([label, value]) => `${label}: ${value}`).join('\n\n')
    setStatus('Your inquiry opens as an email draft. Send it from your email app.')
    location.href = `mailto:businessdevelopment@intiro.com?subject=New%20Project%20Inquiry&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="inquiry-form" onSubmit={submit}>
      {fields.map(([label, placeholder, type]) => (
        <label key={label}>
          <span>{label}</span>
          {type === 'select' ? <select name={label} defaultValue="" required>
            <option value="" disabled>{placeholder}</option>
            {types.map(option => <option key={option}>{option}</option>)}
          </select> : <input name={label} placeholder={placeholder} type={type} required={label === 'Name' || label === 'Email'} />}
        </label>
      ))}
      <label className="col-span-full"><span>Project Details</span>
        <textarea name="Project Details" placeholder="Tell us more about the project (Vision, Scope/Program & Schedule)" required />
      </label>
      <label className="col-span-full"><span>Referral Source</span><input name="Referral Source" placeholder="How did you hear about us?" /></label>
      <div className="col-span-full text-center">
        <button className="min-h-11 px-3 font-bold tracking-widest text-[#611f08] underline underline-offset-4" type="submit">SUBMIT</button>
        <p role="status">{status}</p>
      </div>
    </form>
  )
}
