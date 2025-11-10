import React, { useState } from 'react'


export default function Contact() {
const [form, setForm] = useState({ name: '', email: '', message: '' })
const [sent, setSent] = useState(false)
const [loading, setLoading] = useState(false)


const onChange = (e) => {
const { name, value } = e.target
setForm(f => ({ ...f, [name]: value }))
}


const onSubmit = async (e) => {
e.preventDefault()
setLoading(true)
await new Promise(res => setTimeout(res, 600)) // simule l'envoi; remplacer par fetch POST
setLoading(false)
setSent(true)
setForm({ name: '', email: '', message: '' })
}


return (
<div className="container py-5" style={{ maxWidth: 720 }}>
<h1 className="mb-4">Contact</h1>
{sent && <div className="alert alert-success">Message envoyé avec succès !</div>}
<form onSubmit={onSubmit}>
<div className="row g-3">
<div className="col-md-6">
<label className="form-label">Nom</label>
<input className="form-control" name="name" value={form.name} onChange={onChange} required />
</div>
<div className="col-md-6">
<label className="form-label">Email</label>
<input type="email" className="form-control" name="email" value={form.email} onChange={onChange} required />
</div>
<div className="col-12">
<label className="form-label">Message</label>
<textarea className="form-control" rows={5} name="message" value={form.message} onChange={onChange} required />
</div>
<div className="col-12 d-grid">
<button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Envoi...' : 'Envoyer'}</button>
</div>
</div>
</form>
</div>
)
}