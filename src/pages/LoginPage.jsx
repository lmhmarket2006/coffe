import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { LogIn, AlertCircle, Coffee } from 'lucide-react'

export default function LoginPage() {
  const { signIn } = useAuth()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const t = {
    title: lang === 'ar' ? 'تسجيل الدخول' : 'Sign In',
    subtitle: lang === 'ar' ? 'لوحة تحكم المقهى' : 'Café Dashboard',
    email: lang === 'ar' ? 'البريد الإلكتروني' : 'Email',
    password: lang === 'ar' ? 'كلمة المرور' : 'Password',
    submit: lang === 'ar' ? 'دخول' : 'Sign In',
    error: lang === 'ar' ? 'البريد أو كلمة المرور غير صحيحة' : 'Invalid email or password',
    back: lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home',
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
      navigate('/admin')
    } catch (err) {
      setError(t.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <Coffee className="w-10 h-10 mx-auto mb-4 text-[#111]" />
          <h1 className="text-3xl font-black text-[#111] mb-2">{t.title}</h1>
          <p className="text-[#888] text-sm">{t.subtitle}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-[10px] border-2 border-red-400 bg-red-50 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-600 text-sm font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-[#111] mb-3">{t.email}</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@cafe.com"
              className="input-clean"
              dir="ltr"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#111] mb-3">{t.password}</label>
            <input
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-clean"
              dir="ltr"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-outline w-full !py-4 !text-base"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-[#111] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                {t.submit}
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-8">
          <a href="/" className="text-sm text-[#888] hover:text-[#111] transition-colors">
            ← {t.back}
          </a>
        </div>
      </div>
    </div>
  )
}
