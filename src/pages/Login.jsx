import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function Login() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const navigate = useNavigate()
const { login } = useAuth()


const submit = (e) => {
e.preventDefault()
if (!email || !password) { setError("Veuillez renseigner l'email et le mot de passe."); return }
login({ email })
navigate('/home', { replace: true })
}


return (
<div className="container py-5" style={{ maxWidth: 500 }}>
<h1 className="mb-4">Connexion</h1>
{error && <div className="alert alert-danger">{error}</div>}
<form onSubmit={submit}>
<div className="mb-3">
<label className="form-label">Email</label>
<input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />
</div>
<div className="mb-3">
<label className="form-label">Mot de passe</label>
<input type="password" className="form-control" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" required />
</div>
<button className="btn btn-primary w-100" type="submit">Se connecter</button>
</form>
</div>
)
}