import React, { useState } from 'react'

export default function Contact(){
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function validate(form){
    const e = {}
    if(!form.name.value.trim()) e.name = 'Please enter your name.'
    const email = form.email.value.trim()
    if(!email) e.email = 'Please enter your email.'
    else if(!/\S+@\S+\.\S+/.test(email)) e.email = 'Please enter a valid email.'
    if(form.message.value.trim().length < 15) e.message = 'Please provide at least 15 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev){
    ev.preventDefault()
    const form = ev.target
    if(!validate(form)) return
    setSubmitting(true)
    // Standard Netlify form post
    const data = new FormData(form)
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString()
    })
    .then(() => {
      form.reset()
      alert('Thanks! We will be in touch.')
    })
    .catch(() => alert('Sorry, something went wrong.'))
    .finally(() => setSubmitting(false))
  }

  return (
    <section>
      <h1>Start a Project</h1>
      <form name="contact" data-netlify="true" data-netlify-honeypot="bot-field" className="card form" onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="form-name" value="contact" />

        <p className="visually-hidden">
          <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
        </p>

        <div className="grid">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" autoComplete="name" placeholder="Ama Mensah" />
            <small className="error" aria-live="polite">{errors.name || ''}</small>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" inputMode="email" />
            <small className="error" aria-live="polite">{errors.email || ''}</small>
          </div>
        </div>

        <div className="field">
          <label htmlFor="message">Project brief</label>
          <textarea id="message" name="message" rows="6" placeholder="What are you trying to build? Goals, timeline, examples…"></textarea>
          <small className="help">Min. 15 characters</small>
          <small className="error" aria-live="polite">{errors.message || ''}</small>
        </div>

        <div className="actions">
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Send'}</button>
        </div>
      </form>
      <section className="privacy">
        <p><small>By submitting, you agree to our respectful use of your details to respond to this enquiry.</small></p>
      </section>
    </section>
  )
}
