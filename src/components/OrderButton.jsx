import { useLanguage } from '../context/LanguageContext'
import { useCart } from '../context/CartContext'
import { ShoppingBag, Check } from 'lucide-react'
import { useState } from 'react'

export default function OrderButton({ product }) {
  const { lang } = useLanguage()
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <button
      onClick={handleAdd}
      className={`btn-outline w-full !text-sm transition-all duration-300 ${
        added ? '!bg-[#111] !text-white' : ''
      }`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          {lang === 'ar' ? 'تمت الإضافة' : 'Added'}
        </>
      ) : (
        <>
          <ShoppingBag className="w-4 h-4" />
          {lang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
        </>
      )}
    </button>
  )
}
