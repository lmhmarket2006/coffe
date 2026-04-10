import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react'

export default function CartDrawer({ open, onClose }) {
  const { items, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart()
  const { lang, t } = useLanguage()

  const labels = {
    title: lang === 'ar' ? 'سلة المشتريات' : 'Shopping Cart',
    empty: lang === 'ar' ? 'السلة فارغة' : 'Cart is empty',
    total: lang === 'ar' ? 'المجموع' : 'Total',
    sendWhatsApp: lang === 'ar' ? 'اطلب عبر واتساب' : 'Order via WhatsApp',
    clear: lang === 'ar' ? 'تفريغ السلة' : 'Clear Cart',
    items: lang === 'ar' ? 'منتجات' : 'items',
  }

  const handleWhatsAppOrder = () => {
    const phone = '96558599988'
    const greeting = lang === 'ar' ? 'مرحباً، أريد طلب:' : 'Hello, I want to order:'
    const itemsList = items.map(item => {
      const name = lang === 'ar' ? item.name_ar : item.name_en
      return `• ${name} × ${item.quantity} — ${(item.price * item.quantity).toFixed(3)} ${t.menu.currency}`
    }).join('\n')
    const totalLine = `\n${labels.total}: ${totalPrice.toFixed(3)} ${t.menu.currency}`
    const message = `${greeting}\n\n${itemsList}${totalLine}`
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    clearCart()
    onClose()
  }

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <div className="fixed top-0 bottom-0 end-0 z-50 w-full max-w-md bg-white border-s border-[#eee] flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#eee]">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#111]" />
            <h2 className="text-lg font-black text-[#111]">{labels.title}</h2>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold border border-[#111] text-[#111]">
                {totalItems}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#f5f5f5] rounded-[10px] transition-all">
            <X className="w-5 h-5 text-[#111]" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-[#ddd]" />
              <p className="text-[#aaa]">{labels.empty}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => {
                const name = lang === 'ar' ? item.name_ar : item.name_en
                return (
                  <div key={item.id} className="flex items-center gap-4 p-4 card-clean">
                    <img src={item.image_url} alt={name} className="w-16 h-16 rounded-[10px] object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-[#111] truncate">{name}</h3>
                      <p className="text-xs text-[#888] mt-1">{(item.price * item.quantity).toFixed(3)} {t.menu.currency}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-[#f5f5f5] rounded-lg transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5 text-[#111]" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold text-[#111]">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-[#f5f5f5] rounded-lg transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#111]" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-[#f5f5f5] rounded-[10px] transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-[#aaa]" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#eee] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#111]">{labels.total}</span>
              <span className="text-lg font-black text-[#111]">{totalPrice.toFixed(3)} {t.menu.currency}</span>
            </div>

            <button onClick={handleWhatsAppOrder} className="btn-filled w-full !py-4">
              <MessageCircle className="w-5 h-5" />
              {labels.sendWhatsApp}
            </button>

            <button onClick={() => { clearCart(); onClose() }} className="btn-outline w-full !text-sm !py-3 !border-[1.5px] !text-[#aaa] !border-[#ddd] hover:!text-[#111] hover:!border-[#111] hover:!bg-transparent">
              <Trash2 className="w-4 h-4" />
              {labels.clear}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
