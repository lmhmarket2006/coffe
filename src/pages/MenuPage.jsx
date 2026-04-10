import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'
import { Flame, Snowflake, Cake, LayoutGrid, Search } from 'lucide-react'

export default function MenuPage() {
  const { t, lang } = useLanguage()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_available', true)
      .order('sort_order')
    setProducts(data || [])
    setLoading(false)
  }

  const categories = [
    { key: 'all', label: t.menu.all, icon: LayoutGrid },
    { key: 'hot', label: t.menu.hot, icon: Flame },
    { key: 'cold', label: t.menu.cold, icon: Snowflake },
    { key: 'desserts', label: t.menu.desserts, icon: Cake },
  ]

  const filtered = products
    .filter(p => activeCategory === 'all' || p.category === activeCategory)
    .filter(p => {
      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return (
        p.name_ar?.toLowerCase().includes(q) ||
        p.name_en?.toLowerCase().includes(q) ||
        p.description_ar?.toLowerCase().includes(q) ||
        p.description_en?.toLowerCase().includes(q)
      )
    })

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl font-black text-[#111] mb-5">
            {t.menu.title}
          </h1>
          <p className="text-lg text-[#888] max-w-lg mx-auto">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <div className="relative">
            <Search className="absolute top-1/2 -translate-y-1/2 start-4 w-5 h-5 text-[#aaa]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث عن منتج...' : 'Search products...'}
              className="input-clean !ps-12"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-5 py-3 rounded-[10px] text-sm font-bold transition-all duration-200 border-2 ${
                activeCategory === cat.key
                  ? 'bg-[#111] text-white border-[#111]'
                  : 'bg-transparent text-[#111] border-[#111] hover:bg-[#111] hover:text-white'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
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
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-xl text-[#aaa]">
              {searchQuery ? (lang === 'ar' ? 'لا توجد نتائج' : 'No results found') : t.menu.noProducts}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
