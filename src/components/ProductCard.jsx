import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import OrderButton from './OrderButton'

export default function ProductCard({ product, index }) {
  const { lang, t } = useLanguage()
  const [imageLoaded, setImageLoaded] = useState(false)

  const name = lang === 'ar' ? product.name_ar : product.name_en
  const description = lang === 'ar' ? product.description_ar : product.description_en

  const categoryLabels = {
    hot: t.menu.hot,
    cold: t.menu.cold,
    desserts: t.menu.desserts,
  }

  return (
    <div
      className="card-clean group animate-fade-in-up hover:shadow-lg transition-shadow duration-300"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative h-56 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#f5f5f5] animate-pulse" />
        )}
        <img
          src={product.image_url}
          alt={name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute top-4 start-4">
          <span className="inline-flex items-center px-3 py-1.5 rounded-[10px] text-xs font-bold bg-white/90 backdrop-blur-sm text-[#111] border border-[#eee]">
            {categoryLabels[product.category]}
          </span>
        </div>

        <div className="absolute bottom-4 end-4">
          <span className="px-3 py-1.5 rounded-[10px] text-sm font-bold bg-white/90 backdrop-blur-sm text-[#111] border border-[#eee]">
            {product.price.toFixed(3)} {t.menu.currency}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-[#111] mb-2 line-clamp-1">
          {name}
        </h3>
        <p className="text-sm text-[#888] mb-5 line-clamp-2 leading-relaxed">
          {description}
        </p>
        <OrderButton product={product} />
      </div>
    </div>
  )
}
