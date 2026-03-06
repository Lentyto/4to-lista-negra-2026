import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ProtectedRoute({ children }) {
    const [authorized, setAuthorized] = useState(false)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        async function check() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) { navigate('/login', { replace: true }); return }

            const { data: admin } = await supabase
                .from('admins').select('id').eq('id', user.id).single()

            if (!admin) {
                await supabase.auth.signOut()
                navigate('/login', { replace: true })
                return
            }
            setAuthorized(true)
            setLoading(false)
        }
        check()
    }, [navigate])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary)]">
                <div className="text-[var(--color-accent)] font-[var(--font-mono)] text-lg animate-pulse">
                    VERIFYING CLEARANCE...
                </div>
            </div>
        )
    }
    return authorized ? children : null
}
