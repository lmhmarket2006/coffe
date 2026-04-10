import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'
import {
  Package, ShoppingCart, CalendarCheck, UtensilsCrossed,
  Plus, Pencil, Trash2, X, Save, RefreshCw, BarChart3, AlertTriangle, Upload, Image
} from 'lucide-react'

const TABS = ['overview', 'products', 'orders', 'reservations', 'tables']

const emptyProduct = {
  name_ar: '', name_en: '', description_ar: '', description_en: '',
  price: '', category: 'hot', image_url: '', is_available: true,
}

export default function AdminDashboard() {
  const { t, lang } = useLanguage()
  const [activeTab, setActiveTab] = useState('overview')
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [reservations, setReservations] = useState([])
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [form, setForm] = useState({ ...emptyProduct })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchAll()
  }, [])

  async function fetchAll() {
    setLoading(true)
    const [p, o, r, tb] = await Promise.all([
      supabase.from('products').select('*').order('sort_order'),
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('reservations').select('*, tables(table_number)').order('created_at', { ascending: false }),
      supabase.from('tables').select('*').order('table_number'),
    ])
    setProducts(p.data || [])
    setOrders(o.data || [])
    setReservations(r.data || [])
    setTables(tb.data || [])
    setLoading(false)
  }

  function openAddForm() {
    setEditingProduct(null)
    setForm({ ...emptyProduct })
    setShowForm(true)
    setImageFile(null)
    setImagePreview(null)
  }

  function openEditForm(product) {
    setEditingProduct(product)
    setForm({
      name_ar: product.name_ar,
      name_en: product.name_en,
      description_ar: product.description_ar || '',
      description_en: product.description_en || '',
      price: product.price,
      category: product.category,
      image_url: product.image_url || '',
      is_available: product.is_available,
    })
    setShowForm(true)
    setImageFile(null)
    setImagePreview(null)
  }

  async function handleSaveProduct(e) {
    e.preventDefault()
    setUploading(true)
    let imageUrl = form.image_url

    // Upload image if a new file was selected
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}_${Math.random().toString(36).slice(2)}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(fileName, imageFile, { cacheControl: '3600', upsert: false })

      if (!uploadError) {
        const { data: urlData } = supabase.storage
          .from('products')
          .getPublicUrl(fileName)
        imageUrl = urlData.publicUrl
      }
    }

    const payload = { ...form, price: parseFloat(form.price), image_url: imageUrl }

    if (editingProduct) {
      await supabase.from('products').update(payload).eq('id', editingProduct.id)
    } else {
      await supabase.from('products').insert([payload])
    }
    setShowForm(false)
    setImageFile(null)
    setImagePreview(null)
    setUploading(false)
    fetchAll()
  }

  async function handleDeleteProduct(id) {
    await supabase.from('products').delete().eq('id', id)
    setDeleteConfirm(null)
    fetchAll()
  }

  async function updateOrderStatus(id, status) {
    await supabase.from('orders').update({ status }).eq('id', id)
    fetchAll()
  }

  async function updateReservationStatus(id, status) {
    await supabase.from('reservations').update({ status }).eq('id', id)
    fetchAll()
  }

  async function updateTableStatus(id, status) {
    await supabase.from('tables').update({ status }).eq('id', id)
    fetchAll()
  }

  const tabIcons = {
    overview: BarChart3,
    products: Package,
    orders: ShoppingCart,
    reservations: CalendarCheck,
    tables: UtensilsCrossed,
  }

  const tabLabels = {
    overview: lang === 'ar' ? 'نظرة عامة' : 'Overview',
    products: t.admin.products,
    orders: t.admin.orders,
    reservations: t.admin.reservations,
    tables: t.admin.tables,
  }

  const statusBadge = (status) => {
    const labels = {
      pending: t.admin.pending,
      confirmed: t.admin.confirmed,
      completed: t.admin.completed,
      cancelled: t.admin.cancelled,
      available: lang === 'ar' ? 'متاحة' : 'Available',
      reserved: lang === 'ar' ? 'محجوزة' : 'Reserved',
      occupied: lang === 'ar' ? 'مشغولة' : 'Occupied',
    }
    return (
      <span className="px-3 py-1 rounded-full text-xs font-bold border border-[#111] text-[#111]">
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h1 className="text-4xl sm:text-5xl font-black text-[#111]">
            {t.admin.title}
          </h1>
          <button
            onClick={fetchAll}
            className="btn-outline !text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {lang === 'ar' ? 'تحديث' : 'Refresh'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {TABS.map((tab) => {
            const Icon = tabIcons[tab]
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-5 py-3 rounded-[10px] text-sm font-bold transition-all duration-200 border-2 ${
                  activeTab === tab
                    ? 'bg-[#111] text-white border-[#111]'
                    : 'bg-transparent text-[#111] border-[#111] hover:bg-[#111] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tabLabels[tab]}
              </button>
            )
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: lang === 'ar' ? 'المنتجات' : 'Products', value: products.length, icon: Package, color: '#111' },
                { label: lang === 'ar' ? 'الطلبات' : 'Orders', value: orders.length, icon: ShoppingCart, color: '#111' },
                { label: lang === 'ar' ? 'الحجوزات' : 'Reservations', value: reservations.length, icon: CalendarCheck, color: '#111' },
                { label: lang === 'ar' ? 'الطاولات المشغولة' : 'Occupied Tables', value: tables.filter(tb => tb.status === 'occupied').length + '/' + tables.length, icon: UtensilsCrossed, color: '#111' },
              ].map((stat, i) => (
                <div key={i} className="card-clean p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-[10px] border border-[#eee] flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-[#111]" />
                    </div>
                  </div>
                  <p className="text-3xl font-black text-[#111] mb-1">{stat.value}</p>
                  <p className="text-sm text-[#888]">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="card-clean p-6">
              <h3 className="text-lg font-black text-[#111] mb-4">{lang === 'ar' ? 'آخر الطلبات' : 'Recent Orders'}</h3>
              {orders.length === 0 ? (
                <p className="text-[#aaa] text-center py-8">{t.admin.noData}</p>
              ) : (
                <div className="space-y-3">
                  {orders.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-[#eee] last:border-none">
                      <div>
                        <p className="font-bold text-sm text-[#111]">{order.product_name}</p>
                        <p className="text-xs text-[#aaa]">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        order.status === 'completed' ? 'border-green-300 text-green-600' :
                        order.status === 'confirmed' ? 'border-blue-300 text-blue-600' :
                        order.status === 'cancelled' ? 'border-red-300 text-red-500' :
                        'border-[#ddd] text-[#888]'
                      }`}>
                        {t.admin[order.status] || order.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Reservations */}
            <div className="card-clean p-6">
              <h3 className="text-lg font-black text-[#111] mb-4">{lang === 'ar' ? 'آخر الحجوزات' : 'Recent Reservations'}</h3>
              {reservations.length === 0 ? (
                <p className="text-[#aaa] text-center py-8">{t.admin.noData}</p>
              ) : (
                <div className="space-y-3">
                  {reservations.slice(0, 5).map(res => (
                    <div key={res.id} className="flex items-center justify-between py-3 border-b border-[#eee] last:border-none">
                      <div>
                        <p className="font-bold text-sm text-[#111]">{res.customer_name}</p>
                        <p className="text-xs text-[#aaa]">{res.reservation_date} • {res.guests} {t.reservation.seats}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        res.status === 'confirmed' ? 'border-green-300 text-green-600' :
                        res.status === 'cancelled' ? 'border-red-300 text-red-500' :
                        'border-[#ddd] text-[#888]'
                      }`}>
                        {t.admin[res.status] || res.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-end mb-6">
              <button onClick={openAddForm} className="btn-outline">
                <Plus className="w-4 h-4" />
                {t.admin.addProduct}
              </button>
            </div>

            {showForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
                <div className="bg-white rounded-[10px] p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 border-[#111] animate-fade-in-up">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-black text-[#111]">
                      {editingProduct ? t.admin.editProduct : t.admin.addProduct}
                    </h2>
                    <button onClick={() => setShowForm(false)} className="p-2 hover:bg-[#f5f5f5] rounded-[10px] transition-all">
                      <X className="w-5 h-5 text-[#111]" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.nameAr}</label>
                        <input required value={form.name_ar} onChange={e => setForm(p => ({ ...p, name_ar: e.target.value }))} className="input-clean" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.nameEn}</label>
                        <input required value={form.name_en} onChange={e => setForm(p => ({ ...p, name_en: e.target.value }))} className="input-clean" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.descAr}</label>
                        <textarea value={form.description_ar} onChange={e => setForm(p => ({ ...p, description_ar: e.target.value }))} rows={2} className="input-clean resize-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.descEn}</label>
                        <textarea value={form.description_en} onChange={e => setForm(p => ({ ...p, description_en: e.target.value }))} rows={2} className="input-clean resize-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.price}</label>
                        <input required type="number" step="0.001" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="input-clean" dir="ltr" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#111] mb-2">{t.admin.category}</label>
                        <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className="input-clean">
                          <option value="hot">{t.menu.hot}</option>
                          <option value="cold">{t.menu.cold}</option>
                          <option value="desserts">{t.menu.desserts}</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#111] mb-2">{lang === 'ar' ? 'صورة المنتج' : 'Product Image'}</label>
                      
                      {/* Preview */}
                      {(imagePreview || form.image_url) && (
                        <div className="mb-3 relative w-full h-40 rounded-[10px] overflow-hidden border border-[#eee]">
                          <img src={imagePreview || form.image_url} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => { setImageFile(null); setImagePreview(null); setForm(p => ({ ...p, image_url: '' })) }}
                            className="absolute top-2 end-2 p-1.5 bg-white/90 rounded-lg hover:bg-white transition-all"
                          >
                            <X className="w-4 h-4 text-[#111]" />
                          </button>
                        </div>
                      )}

                      {/* Upload button */}
                      <label className="btn-outline w-full cursor-pointer justify-center !py-4 !border-dashed">
                        <Upload className="w-4 h-4" />
                        {imageFile ? imageFile.name : (lang === 'ar' ? 'اختر صورة أو اسحبها هنا' : 'Choose or drag an image')}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="hidden"
                          onChange={e => {
                            const file = e.target.files[0]
                            if (file) {
                              setImageFile(file)
                              setImagePreview(URL.createObjectURL(file))
                            }
                          }}
                        />
                      </label>

                      {/* Or paste URL */}
                      <div className="mt-3">
                        <p className="text-xs text-[#aaa] mb-2 text-center">{lang === 'ar' ? 'أو أدخل رابط الصورة' : 'Or paste image URL'}</p>
                        <input value={form.image_url} onChange={e => setForm(p => ({ ...p, image_url: e.target.value }))} placeholder="https://..." className="input-clean !text-xs !py-2.5" dir="ltr" />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button type="submit" disabled={uploading} className="btn-filled flex-1">
                        {uploading ? (
                          <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        {uploading ? (lang === 'ar' ? 'جاري الرفع...' : 'Uploading...') : t.admin.save}
                      </button>
                      <button type="button" onClick={() => setShowForm(false)} className="btn-outline !px-8">
                        {t.admin.cancel}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className="card-clean overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#eee]">
                      <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{lang === 'ar' ? 'الصورة' : 'Image'}</th>
                      <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.productName}</th>
                      <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.category}</th>
                      <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.price}</th>
                      <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eee]">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#fafafa] transition-colors">
                        <td className="px-6 py-5">
                          <img src={p.image_url} alt="" className="w-12 h-12 rounded-[10px] object-cover border border-[#eee]" />
                        </td>
                        <td className="px-6 py-5">
                          <div className="font-bold text-[#111] text-sm">{lang === 'ar' ? p.name_ar : p.name_en}</div>
                          <div className="text-xs text-[#aaa] mt-0.5">{lang === 'ar' ? p.name_en : p.name_ar}</div>
                        </td>
                        <td className="px-6 py-5 text-sm text-[#666]">{p.category === 'hot' ? t.menu.hot : p.category === 'cold' ? t.menu.cold : t.menu.desserts}</td>
                        <td className="px-6 py-5 text-sm font-bold text-[#111]">{p.price.toFixed(3)} {t.menu.currency}</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <button onClick={() => openEditForm(p)} className="p-2 rounded-[10px] text-[#111] hover:bg-[#f0f0f0] transition-all border border-[#ddd]">
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button onClick={() => setDeleteConfirm(p.id)} className="p-2 rounded-[10px] text-[#111] hover:bg-[#f0f0f0] transition-all border border-[#ddd]">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {products.length === 0 && (
                <div className="text-center py-16 text-[#aaa]">{t.admin.noData}</div>
              )}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="card-clean overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#eee]">
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.productName}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.quantity}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.status}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.date}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eee]">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-[#fafafa] transition-colors">
                      <td className="px-6 py-5 text-sm font-bold text-[#111]">{o.product_name}</td>
                      <td className="px-6 py-5 text-sm text-[#666]">{o.quantity}</td>
                      <td className="px-6 py-5">{statusBadge(o.status)}</td>
                      <td className="px-6 py-5 text-sm text-[#666]" dir="ltr">{new Date(o.created_at).toLocaleDateString()}</td>
                      <td className="px-6 py-5">
                        <select
                          value={o.status}
                          onChange={e => updateOrderStatus(o.id, e.target.value)}
                          className="input-clean !py-2 !text-xs !w-auto"
                        >
                          <option value="pending">{t.admin.pending}</option>
                          <option value="confirmed">{t.admin.confirmed}</option>
                          <option value="completed">{t.admin.completed}</option>
                          <option value="cancelled">{t.admin.cancelled}</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {orders.length === 0 && (
              <div className="text-center py-16 text-[#aaa]">{t.admin.noData}</div>
            )}
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div className="card-clean overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#eee]">
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.customerName}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.tableNumber}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.date}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.time}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.guests}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.status}</th>
                    <th className="px-6 py-4 text-start text-xs font-black text-[#111] uppercase tracking-widest">{t.admin.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eee]">
                  {reservations.map((r) => (
                    <tr key={r.id} className="hover:bg-[#fafafa] transition-colors">
                      <td className="px-6 py-5 text-sm font-bold text-[#111]">{r.customer_name}</td>
                      <td className="px-6 py-5 text-sm text-[#666]">#{r.tables?.table_number}</td>
                      <td className="px-6 py-5 text-sm text-[#666]" dir="ltr">{r.reservation_date}</td>
                      <td className="px-6 py-5 text-sm text-[#666]" dir="ltr">{r.reservation_time}</td>
                      <td className="px-6 py-5 text-sm text-[#666]">{r.guests}</td>
                      <td className="px-6 py-5">{statusBadge(r.status)}</td>
                      <td className="px-6 py-5">
                        <select
                          value={r.status}
                          onChange={e => updateReservationStatus(r.id, e.target.value)}
                          className="input-clean !py-2 !text-xs !w-auto"
                        >
                          <option value="pending">{t.admin.pending}</option>
                          <option value="confirmed">{t.admin.confirmed}</option>
                          <option value="cancelled">{t.admin.cancelled}</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {reservations.length === 0 && (
              <div className="text-center py-16 text-[#aaa]">{t.admin.noData}</div>
            )}
          </div>
        )}

        {/* Tables Tab */}
        {activeTab === 'tables' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tables.map((table) => (
              <div key={table.id} className="card-clean p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-[#111]">#{table.table_number}</span>
                  {statusBadge(table.status)}
                </div>
                <div className="text-sm text-[#888] mb-5">
                  {table.seats} {lang === 'ar' ? 'مقاعد' : 'seats'}
                </div>
                <select
                  value={table.status}
                  onChange={e => updateTableStatus(table.id, e.target.value)}
                  className="input-clean !py-2.5 !text-sm"
                >
                  <option value="available">{lang === 'ar' ? 'متاحة' : 'Available'}</option>
                  <option value="reserved">{lang === 'ar' ? 'محجوزة' : 'Reserved'}</option>
                  <option value="occupied">{lang === 'ar' ? 'مشغولة' : 'Occupied'}</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-[10px] p-8 w-full max-w-sm border-2 border-[#111] animate-fade-in-up text-center">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full border-2 border-red-400 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-red-500" />
            </div>
            <h3 className="text-lg font-black text-[#111] mb-2">
              {t.admin.confirmDelete}
            </h3>
            <p className="text-sm text-[#888] mb-8">
              {lang === 'ar' ? 'هذا الإجراء لا يمكن التراجع عنه' : 'This action cannot be undone'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="btn-outline flex-1"
              >
                {t.admin.cancel}
              </button>
              <button
                onClick={() => handleDeleteProduct(deleteConfirm)}
                className="flex-1 px-6 py-3 rounded-[10px] bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-all"
              >
                <Trash2 className="w-4 h-4 inline me-2" />
                {t.admin.deleteProduct}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
