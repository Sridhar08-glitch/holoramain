import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import FormField from '../../components/FormField.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ApiError } from '../../lib/apiClient.js'

const specialtyOptions = [
  'Combat Sports (MMA / Boxing / Muay Thai / BJJ / Kickboxing)',
  'Team Sports',
  'Athletics & Track',
  'Swimming & Aquatics',
  'Strength & Conditioning',
  'Endurance',
  'Nutrition & Recovery',
  'Longevity & Wellness',
  'Youth & Family',
  'Dance & Movement',
]

const selectClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'
const inputClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'
const fileClass =
  'mt-2 w-full rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-purple file:px-4 file:py-1.5 file:text-xs file:font-bold file:uppercase file:text-white dark:border-white/15 dark:bg-white/5 dark:text-white/70'

const initialForm = {
  full_name: '',
  email: '',
  phone: '',
  experience: '',
  primary_specialty: '',
  languages: '',
  bio: '',
  nationality: '',
  country: '',
  city: '',
  locations: '',
  schedule: '',
  gym_session_price: '',
  virtual_session_price: '',
  home_training_price: '',
  training_plan_price: '',
}

export default function TrainerRegister() {
  const auth = useAuth()
  const [form, setForm] = useState(() => ({
    ...initialForm,
    full_name: auth.user?.full_name || auth.user?.display_name || '',
    email: auth.user?.email || '',
  }))
  const [secondarySpecialties, setSecondarySpecialties] = useState([])
  const [modes, setModes] = useState({
    supports_gym_training: false,
    supports_virtual_training: false,
    supports_home_training: false,
    supports_training_plan: false,
  })
  const [profileImage, setProfileImage] = useState(null)
  const [certificates, setCertificates] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function toggleSecondary(spec) {
    setSecondarySpecialties((list) => (list.includes(spec) ? list.filter((s) => s !== spec) : [...list, spec]))
  }

  function toggleMode(key) {
    setModes((m) => ({ ...m, [key]: !m[key] }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([key, value]) => {
        if (value !== '') fd.append(key, value)
      })
      fd.append('secondary_specialties', JSON.stringify(secondarySpecialties.filter((s) => s !== form.primary_specialty)))
      fd.append('languages', JSON.stringify(form.languages.split(',').map((l) => l.trim()).filter(Boolean)))
      fd.append('locations', JSON.stringify(form.locations.split(',').map((l) => l.trim()).filter(Boolean)))
      Object.entries(modes).forEach(([key, value]) => fd.append(key, value ? 'true' : 'false'))
      if (profileImage) fd.append('profile_image', profileImage)
      certificates.forEach((file) => fd.append('certificates', file))

      await auth.submitTrainerApplication(fd)
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong submitting your application. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <AuthShell eyebrow="Trainer Ecosystem" title="Application received!" subtitle="Thanks for applying to the Holora Trainer Network.">
        <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold text-xl font-black text-brand-purpledark">✓</div>
          <p className="mt-4 font-semibold text-brand-purple dark:text-white">Your application is under review</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
            Our team reviews every trainer application manually. We'll follow up by email once your TrainerConsole is
            activated. In the meantime, register a member account so you're ready to go the moment you're approved.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/register" className="btn-purple flex-1 text-center">
            <span>Create Member Account</span>
          </Link>
          <Link
            to="/trainers-hub"
            className="flex-1 rounded-full border-2 border-brand-purple px-7 py-3 text-center text-sm font-bold uppercase tracking-wide text-brand-purple transition-colors hover:bg-brand-purple hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
          >
            Explore Trainers Hub
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      eyebrow="Trainer Ecosystem"
      title="Register as a Trainer"
      subtitle="Turn your knowledge into global impact. Applications are reviewed by our team before your TrainerConsole is activated."
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </p>
        )}

        <FormField id="full_name" name="full_name" label="Full Name" placeholder="Jane Doe" autoComplete="name" required value={form.full_name} onChange={update} />
        <FormField id="email" name="email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" required value={form.email} onChange={update} />
        <FormField id="phone" name="phone" label="Phone" type="tel" placeholder="+1 555 000 0000" autoComplete="tel" value={form.phone} onChange={update} />
        <FormField id="experience" name="experience" label="Years of Experience" type="number" placeholder="5" value={form.experience} onChange={update} />

        <div>
          <label htmlFor="primary_specialty" className="block text-sm font-semibold text-brand-purple dark:text-white">
            Primary Specialty
          </label>
          <select id="primary_specialty" name="primary_specialty" value={form.primary_specialty} onChange={update} className={selectClass} required>
            <option value="" disabled>
              Select your primary specialty
            </option>
            {specialtyOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-semibold text-brand-purple dark:text-white">Secondary Specialties</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {specialtyOptions
              .filter((s) => s !== form.primary_specialty)
              .map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleSecondary(s)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    secondarySpecialties.includes(s)
                      ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                      : 'border-slate-300 text-slate-600 hover:border-brand-purple dark:border-white/15 dark:text-white/60'
                  }`}
                >
                  {s}
                </button>
              ))}
          </div>
        </div>

        <FormField id="languages" name="languages" label="Languages (comma separated)" placeholder="English, Spanish" value={form.languages} onChange={update} />

        <label className="block text-sm">
          <span className="font-semibold text-brand-purple dark:text-white">Bio</span>
          <textarea name="bio" value={form.bio} onChange={update} rows={4} placeholder="Tell athletes about your coaching background…" className={inputClass} />
        </label>

        <div className="grid gap-5 sm:grid-cols-3">
          <FormField id="nationality" name="nationality" label="Nationality" value={form.nationality} onChange={update} />
          <FormField id="country" name="country" label="Country" value={form.country} onChange={update} />
          <FormField id="city" name="city" label="City" value={form.city} onChange={update} />
        </div>
        <FormField id="locations" name="locations" label="Training Locations (comma separated)" placeholder="Gym name, Studio name" value={form.locations} onChange={update} />

        <div>
          <span className="block text-sm font-semibold text-brand-purple dark:text-white">Training Modes Offered</span>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {[
              { key: 'supports_gym_training', label: 'In-Gym Training' },
              { key: 'supports_virtual_training', label: 'Virtual Training' },
              { key: 'supports_home_training', label: 'Home Training' },
              { key: 'supports_training_plan', label: 'Custom Training Plans' },
            ].map((m) => (
              <label key={m.key} className="flex items-center gap-2 text-sm text-slate-600 dark:text-white/70">
                <input
                  type="checkbox"
                  checked={modes[m.key]}
                  onChange={() => toggleMode(m.key)}
                  className="rounded border-slate-300 text-brand-purple focus:ring-brand-purple dark:border-white/20 dark:bg-white/5"
                />
                {m.label}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {modes.supports_gym_training && (
            <FormField id="gym_session_price" name="gym_session_price" label="Gym Session Price" type="number" value={form.gym_session_price} onChange={update} />
          )}
          {modes.supports_virtual_training && (
            <FormField id="virtual_session_price" name="virtual_session_price" label="Virtual Session Price" type="number" value={form.virtual_session_price} onChange={update} />
          )}
          {modes.supports_home_training && (
            <FormField id="home_training_price" name="home_training_price" label="Home Session Price" type="number" value={form.home_training_price} onChange={update} />
          )}
          {modes.supports_training_plan && (
            <FormField id="training_plan_price" name="training_plan_price" label="Training Plan Price" type="number" value={form.training_plan_price} onChange={update} />
          )}
        </div>

        <label className="block text-sm">
          <span className="font-semibold text-brand-purple dark:text-white">Typical Weekly Schedule</span>
          <textarea
            name="schedule"
            value={form.schedule}
            onChange={update}
            rows={3}
            placeholder="e.g. Mon–Fri 6am–2pm, Sat mornings"
            className={inputClass}
          />
        </label>

        <label className="block text-sm">
          <span className="font-semibold text-brand-purple dark:text-white">Profile Photo</span>
          <input type="file" accept="image/*" onChange={(e) => setProfileImage(e.target.files?.[0] || null)} className={fileClass} />
        </label>

        <label className="block text-sm">
          <span className="font-semibold text-brand-purple dark:text-white">Certifications (PDF or images, multiple allowed)</span>
          <input
            type="file"
            accept="image/*,.pdf"
            multiple
            onChange={(e) => setCertificates(Array.from(e.target.files || []))}
            className={fileClass}
          />
        </label>

        <button type="submit" disabled={submitting} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Submitting…' : 'Submit Application'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/70">
        Already applied?{' '}
        <Link to="/account" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
          Check your account
        </Link>{' '}
        for your application status.
      </p>
    </AuthShell>
  )
}
