import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { writeClient } from '../lib/sanity'

const initialForm = {
  name: '',
  organization: '',
  position: '',
  workEmail: '',
  phone: '',
  employees: '',
  industry: '',
  country: '',
  website: '',
  linkedIn: '',
  facebook: '',
  instagram: '',
  x: '',
  tiktok: '',
  youtube: '',
  publishingFrequency: '',
  currentTools: '',
  biggestChallenge: '',
  interests: [],
  organizationSummary: '',
  consent: false,
}

const interests = [
  'Content Operations',
  'Content Infrastructure',
  'Websites',
  'AI as a Service',
  'Integrations',
  'Communication Systems',
]

function Field({ label, value, onChange, type = 'text', required = false }) {
  return (
    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
      {label}{required ? ' *' : ''}
      <input type={type} value={value} onChange={event => onChange(event.target.value)} className="assessment-input" />
    </label>
  )
}

export default function Assessment() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const toggleInterest = interest => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(item => item !== interest)
        : [...prev.interests, interest],
    }))
  }

  const submit = async event => {
    event.preventDefault()
    setStatus('submitting')
    setError('')

    try {
      await writeClient.create({
        _type: 'assessment',
        ...form,
        submittedAt: new Date().toISOString(),
      })
      navigate('/dashboard')
    } catch (err) {
      setStatus('error')
      setError('Assessment could not be submitted. Check the Sanity write token and assessment schema.')
      console.error('Assessment submit failed:', err)
    }
  }

  return (
    <main className="pt-24">
      <section className="section-pad">
        <div className="section-container grid gap-12 lg:grid-cols-[0.36fr_0.64fr]">
          <div>
            <p className="section-label">Assessment</p>
            <h1 className="section-title">Map the capability Lens should operate.</h1>
            <p className="section-description mt-5">
              This is the single assessment flow across Lens Automation. We use it to understand the organization, systems and communication responsibility before recommending scope.
            </p>
          </div>

          <form onSubmit={submit} className="grid gap-8">
            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Personal</p>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Name" value={form.name} onChange={value => update('name', value)} required />
                <Field label="Organization" value={form.organization} onChange={value => update('organization', value)} required />
                <Field label="Position" value={form.position} onChange={value => update('position', value)} />
                <Field label="Work Email" value={form.workEmail} onChange={value => update('workEmail', value)} type="email" required />
                <Field label="Phone" value={form.phone} onChange={value => update('phone', value)} />
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Organization</p>
              <div className="grid gap-4 md:grid-cols-3">
                <Field label="Employees" value={form.employees} onChange={value => update('employees', value)} />
                <Field label="Industry" value={form.industry} onChange={value => update('industry', value)} />
                <Field label="Country" value={form.country} onChange={value => update('country', value)} />
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Digital Presence</p>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  ['website', 'Website'],
                  ['linkedIn', 'LinkedIn'],
                  ['facebook', 'Facebook'],
                  ['instagram', 'Instagram'],
                  ['x', 'X'],
                  ['tiktok', 'TikTok'],
                  ['youtube', 'YouTube'],
                ].map(([field, label]) => (
                  <Field key={field} label={label} value={form[field]} onChange={value => update(field, value)} />
                ))}
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Communications</p>
              <div className="grid gap-4">
                <Field label="Publishing Frequency" value={form.publishingFrequency} onChange={value => update('publishingFrequency', value)} />
                <Field label="Current Tools" value={form.currentTools} onChange={value => update('currentTools', value)} />
                <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
                  Biggest Challenge
                  <textarea value={form.biggestChallenge} onChange={event => update('biggestChallenge', event.target.value)} className="assessment-input min-h-32 resize-none" />
                </label>
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Interest</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {interests.map(interest => (
                  <button
                    type="button"
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className="assessment-choice"
                    data-active={form.interests.includes(interest)}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <p className="section-label">Final</p>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
                Tell us about your organization.
                <textarea value={form.organizationSummary} onChange={event => update('organizationSummary', event.target.value)} className="assessment-input min-h-48 resize-none" required />
              </label>
              <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-white/62">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={event => update('consent', event.target.checked)}
                  className="mt-1"
                  required
                />
                I agree to receive updates and communications from Lens Automation.
              </label>
              {error && <p className="mt-5 text-sm text-[#ff8dbd]">{error}</p>}
              <button type="submit" className="btn-primary mt-8 w-full justify-center" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting...' : 'Submit Assessment'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}
