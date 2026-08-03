import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell.jsx'
import FormField from '../components/FormField.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { ApiError } from '../lib/apiClient.js'

const selectClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'
const inputClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'

const categories = [
  ['fitness', 'Fitness'],
  ['yoga', 'Yoga'],
  ['martial_arts', 'Martial Arts'],
  ['running', 'Run Club / Running'],
  ['cycling', 'Cycling'],
  ['dance', 'Dance'],
  ['wellness', 'Wellness / Mindfulness'],
  ['sports', 'Sports'],
  ['workshop', 'Workshop / Retreat'],
  ['other', 'Other'],
]

function Section({ index, title, subtitle, children }) {
  return (
    <div className="border-t border-slate-200 pt-6 first:border-0 first:pt-0 dark:border-white/10">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-purple text-xs font-bold text-white">
          {index}
        </span>
        <h3 className="font-display text-lg font-bold text-brand-purple dark:text-white">{title}</h3>
      </div>
      {subtitle && <p className="mt-1 pl-10 text-xs text-slate-500 dark:text-white/50">{subtitle}</p>}
      <div className="mt-5 space-y-5 pl-0 sm:pl-10">{children}</div>
    </div>
  )
}

export default function EventApplication() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    organizer_type: 'private',
    organizer_display_name: auth.user?.full_name || auth.user?.display_name || '',
    organizer_email: auth.user?.email || '',
    organizer_phone: '',
    country: '',
    legal_name: '',
    registration_number: '',
    registered_address: '',
    title: '',
    category: 'fitness',
    summary: '',
    description: '',
    languages: '',
    tags: '',
    event_type: 'in_person',
    city: '',
    venue_name: '',
    venue_address: '',
    google_maps_link: '',
    online_url: '',
    online_platform: '',
    timezone: 'Asia/Dubai',
    start_at: '',
    end_at: '',
    price_type: 'free',
    price_per_person: '',
    currency: '',
    ticket_required: false,
    ticket_url: '',
    cover_image_url: '',
  })
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  function update(e) {
    const { name, type, checked, value } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!confirmed) {
      setError('Please confirm you have the rights to promote this event before submitting.')
      return
    }
    setSubmitting(true)
    try {
      const payload = { ...form, confirm_rights: true, confirm_lawful: true }
      if (payload.start_at) payload.start_at = new Date(payload.start_at).toISOString()
      if (payload.end_at) payload.end_at = new Date(payload.end_at).toISOString()
      if (payload.price_per_person !== '') payload.price_per_person = Number(payload.price_per_person)
      else delete payload.price_per_person
      Object.keys(payload).forEach((k) => {
        if (payload[k] === '') delete payload[k]
      })
      const data = await auth.submitEvent(payload)
      setResult(data)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong submitting your event. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (result) {
    return (
      <AuthShell eyebrow="Event Submitted" title="Your event is under review" subtitle={`Reference: ${result.ref_id || '—'}`} wide>
        <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold text-xl font-black text-brand-purpledark">✓</div>
          <p className="mt-4 font-semibold text-brand-purple dark:text-white">Thanks — the Holora team is reviewing your submission</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
            You'll get a decision by email within 24–48 hours. Once approved, your event appears in the public Holora
            events feed.
          </p>
        </div>
        <Link to="/events" className="btn-purple mt-6 w-full text-center">
          <span>Back to Events</span>
        </Link>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      eyebrow="Submit An Event"
      title="Share your event with the Holora community"
      subtitle="Every submission is reviewed by the Holora team before it goes live on the public events feed."
      wide
    >
      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </p>
        )}

        <Section index={1} title="Organizer">
          <div>
            <span className="text-sm font-semibold text-brand-purple dark:text-white">Organizing As</span>
            <div className="mt-2 flex gap-3">
              {[
                ['private', 'Private / Instructor'],
                ['company', 'Company / Studio'],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setForm((f) => ({ ...f, organizer_type: value }))}
                  className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    form.organizer_type === value
                      ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                      : 'border-slate-300 text-slate-600 hover:border-brand-purple dark:border-white/15 dark:text-white/60'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="organizer_display_name" label="Your / Organizer Name" required value={form.organizer_display_name} onChange={update} />
            <FormField id="organizer_email" label="Contact Email" type="email" required value={form.organizer_email} onChange={update} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="organizer_phone" label="Phone" type="tel" value={form.organizer_phone} onChange={update} />
            <FormField id="country" label="Country" value={form.country} onChange={update} />
          </div>
          {form.organizer_type === 'company' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="legal_name" label="Legal Company Name" required value={form.legal_name} onChange={update} />
              <FormField id="registration_number" label="Registration Number" required value={form.registration_number} onChange={update} />
              <label className="block text-sm sm:col-span-2">
                <span className="font-semibold text-brand-purple dark:text-white">Registered Address</span>
                <textarea name="registered_address" value={form.registered_address} onChange={update} rows={2} required className={inputClass} />
              </label>
            </div>
          )}
        </Section>

        <Section index={2} title="Event Details">
          <FormField id="title" label="Event Title" required value={form.title} onChange={update} />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-brand-purple dark:text-white">
                Category
              </label>
              <select id="category" name="category" value={form.category} onChange={update} className={selectClass}>
                {categories.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <FormField id="languages" label="Languages (comma separated)" placeholder="English, Arabic" value={form.languages} onChange={update} />
          </div>
          <FormField id="summary" label="Short Summary (max 200 characters)" value={form.summary} onChange={update} />
          <label className="block text-sm">
            <span className="font-semibold text-brand-purple dark:text-white">Full Description</span>
            <textarea name="description" value={form.description} onChange={update} rows={4} required className={inputClass} />
          </label>
          <FormField id="tags" label="Tags (comma separated)" placeholder="beginner-friendly, outdoor" value={form.tags} onChange={update} />
        </Section>

        <Section index={3} title="Location">
          <div>
            <span className="text-sm font-semibold text-brand-purple dark:text-white">Event Type</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                ['in_person', 'In-Person'],
                ['online', 'Online'],
                ['hybrid', 'Hybrid'],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setForm((f) => ({ ...f, event_type: value }))}
                  className={`rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                    form.event_type === value
                      ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                      : 'border-slate-300 text-slate-600 hover:border-brand-purple dark:border-white/15 dark:text-white/60'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {form.event_type !== 'online' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="city" label="City" value={form.city} onChange={update} />
              <FormField id="venue_name" label="Venue Name" value={form.venue_name} onChange={update} />
              <FormField id="venue_address" label="Venue Address" value={form.venue_address} onChange={update} />
              <FormField id="google_maps_link" label="Google Maps Link" type="url" value={form.google_maps_link} onChange={update} />
            </div>
          )}
          {form.event_type !== 'in_person' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="online_url" label="Online Access URL (https://)" type="url" required value={form.online_url} onChange={update} />
              <FormField id="online_platform" label="Platform" placeholder="Zoom, YouTube Live…" value={form.online_platform} onChange={update} />
            </div>
          )}
        </Section>

        <Section index={4} title="Date & Time">
          <div className="grid gap-5 sm:grid-cols-3">
            <FormField id="start_at" label="Starts" type="datetime-local" required value={form.start_at} onChange={update} />
            <FormField id="end_at" label="Ends" type="datetime-local" required value={form.end_at} onChange={update} />
            <FormField id="timezone" label="Timezone" value={form.timezone} onChange={update} />
          </div>
        </Section>

        <Section index={5} title="Pricing">
          <div>
            <span className="text-sm font-semibold text-brand-purple dark:text-white">Price Type</span>
            <div className="mt-2 flex gap-3">
              {[
                ['free', 'Free'],
                ['paid', 'Paid'],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setForm((f) => ({ ...f, price_type: value }))}
                  className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    form.price_type === value
                      ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                      : 'border-slate-300 text-slate-600 hover:border-brand-purple dark:border-white/15 dark:text-white/60'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {form.price_type === 'paid' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="price_per_person" label="Price Per Person" type="number" required value={form.price_per_person} onChange={update} />
              <FormField id="currency" label="Currency" placeholder="EUR, USD, QAR…" value={form.currency} onChange={update} />
            </div>
          )}
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-white/70">
            <input
              type="checkbox"
              name="ticket_required"
              checked={form.ticket_required}
              onChange={update}
              className="rounded border-slate-300 text-brand-purple focus:ring-brand-purple dark:border-white/20 dark:bg-white/5"
            />
            A ticket / RSVP link is required to attend
          </label>
          {form.ticket_required && <FormField id="ticket_url" label="Ticket / RSVP URL" type="url" value={form.ticket_url} onChange={update} />}
        </Section>

        <Section index={6} title="Media" subtitle="Optional — link a cover image instead of uploading one directly.">
          <FormField id="cover_image_url" label="Cover Image URL" type="url" value={form.cover_image_url} onChange={update} />
        </Section>

        <div className="border-t border-slate-200 pt-6 dark:border-white/10">
          <label className="flex items-start gap-3 text-sm text-slate-600 dark:text-white/70">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-brand-purple focus:ring-brand-purple dark:border-white/20 dark:bg-white/5"
            />
            <span>
              I confirm I have the rights to promote this event and that the information provided is accurate and
              lawful.
            </span>
          </label>
          <button type="submit" disabled={submitting} className="btn-purple mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60">
            <span>{submitting ? 'Submitting…' : 'Submit Event For Review'}</span>
          </button>
        </div>
      </form>
    </AuthShell>
  )
}
