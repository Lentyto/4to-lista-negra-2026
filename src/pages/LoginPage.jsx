import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) { setError(authError.message); setLoading(false); return }

        const { data: admin } = await supabase
            .from('admins').select('id').eq('id', data.user.id).single()

        if (!admin) {
            setError('Not authorized')
            await supabase.auth.signOut()
            setLoading(false)
            return
        }
        navigate('/', { replace: true })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary)] px-4">
            <div className="w-full max-w-sm text-center">
                <h1 className="text-4xl font-[var(--font-heading)] text-white tracking-wider mb-1">
                    LISTA NEGRA
                </h1>
                <p className="text-[var(--color-text-muted)] font-[var(--font-mono)] text-[0.65rem] tracking-wider uppercase mb-10">
                    Authorized personnel only
                </p>

                <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
                    <div>
                        <label className="block text-[var(--color-text-muted)] font-[var(--font-mono)] text-[0.6rem] tracking-wider uppercase mb-1">
                            EMAIL
                        </label>
                        <input
                            type="email" value={email} onChange={e => setEmail(e.target.value)}
                            className="admin-input" required autoFocus
                        />
                    </div>
                    <div>
                        <label className="block text-[var(--color-text-muted)] font-[var(--font-mono)] text-[0.6rem] tracking-wider uppercase mb-1">
                            PASSWORD
                        </label>
                        <input
                            type="password" value={password} onChange={e => setPassword(e.target.value)}
                            className="admin-input" required
                        />
                    </div>

                    {error && (
                        <p className="text-[var(--color-accent)] font-[var(--font-mono)] text-xs">{error}</p>
                    )}

                    <button
                        type="submit" disabled={loading}
                        className="btn-primary w-full text-sm tracking-widest disabled:opacity-50 mt-2 cursor-pointer"
                    >
                        {loading ? 'SIGNING IN...' : 'LOGIN'}
                    </button>
                </form>
            </div>
        </div>
    )
}
