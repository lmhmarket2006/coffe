import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'
import { ArrowDown, Coffee, Sparkles, Clock, MapPin } from 'lucide-react'

export default function HomePage() {
  const { t, lang } = useLanguage()
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeatured()
  }, [])

  async function fetchFeatured() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_available', true)
      .order('sort_order')
      .limit(6)
    setFeatured(data || [])
    setLoading(false)
  }

  const stats = [
    { icon: Coffee, value: '50+', label: lang === 'ar' ? 'مشروب مميز' : 'Specialty Drinks' },
    { icon: Sparkles, value: '100%', label: lang === 'ar' ? 'مكونات طبيعية' : 'Natural Ingredients' },
    { icon: Clock, value: '7AM-12AM', label: lang === 'ar' ? 'أوقات العمل' : 'Working Hours' },
    { icon: MapPin, value: lang === 'ar' ? 'الكويت' : 'Kuwait', label: lang === 'ar' ? 'موقعنا' : 'Our Location' },
  ]

  return (
    <div>
      {/* Hero - Clean white with bold typography */}
      <section className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-8 animate-fade-in-up">
            <span className="btn-outline !text-xs !px-4 !py-2 !border-[1.5px] !cursor-default">
              <Coffee className="w-3.5 h-3.5" />
              {t.hero.subtitle}
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[#111] mb-10 leading-[0.95] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {t.hero.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#888] max-w-xl mx-auto mb-16 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/menu" className="btn-filled !px-10 !py-4 !text-lg">
              {t.hero.cta}
              <ArrowDown className="w-5 h-5" />
            </Link>
            <Link to="/reserve" className="btn-outline !px-10 !py-4 !text-lg">
              {t.hero.reserve}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white border-t border-[#eee]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 mx-auto mb-5 rounded-[10px] border border-[#eee] flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-[#111]" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-[#111] mb-2">{stat.value}</div>
                <div className="text-sm text-[#888] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#111] mb-5">
              {t.menu.title}
            </h2>
            <p className="text-lg text-[#888] max-w-lg mx-auto">
              {t.menu.subtitle}
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-clean animate-pulse">
                  <div className="h-56 bg-[#f5f5f5]" />
                  <div className="p-6 space-y-4">
                    <div className="h-5 bg-[#f5f5f5] rounded-lg w-3/4" />
                    <div className="h-4 bg-[#f5f5f5] rounded-lg w-full" />
                    <div className="h-10 bg-[#f5f5f5] rounded-[10px] w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Link to="/menu" className="btn-outline !px-10 !py-4 !text-lg">
              {t.hero.cta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
