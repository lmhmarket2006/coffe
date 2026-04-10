import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  const { lang } = useLanguage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="text-center">
        <h1 className="text-[150px] sm:text-[200px] font-black text-[#111] leading-none mb-4">
          404
        </h1>
        <p className="text-xl text-[#888] mb-12">
          {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </p>
        <Link to="/" className="btn-outline !px-10 !py-4 !text-lg">
          <Home className="w-5 h-5" />
          {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
        </Link>
      </div>
    </div>
  )
}
