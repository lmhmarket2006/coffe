import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'
import { Users, Check, CalendarDays } from 'lucide-react'

export default function ReservePage() {
  const { t, lang } = useLanguage()
  const [tables, setTables] = useState([])
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    reservation_date: '',
    reservation_time: '',
    guests: 2,
    table_id: '',
    notes: '',
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchTables()
  }, [])

  async function fetchTables() {
    const { data } = await supabase
      .from('tables')
      .select('*')
      .order('table_number')
    setTables(data || [])
    setLoading(false)
  }

  function validate() {
    const errs = {}
    if (!form.customer_name.trim()) errs.customer_name = lang === 'ar' ? 'الاسم مطلوب' : 'Name is required'
    if (!form.phone.trim()) {
      errs.phone = lang === 'ar' ? 'رقم الهاتف مطلوب' : 'Phone is required'
    } else if (!/^\+?[\d\s-]{8,}$/.test(form.phone.trim())) {
      errs.phone = lang === 'ar' ? 'رقم هاتف غير صالح' : 'Invalid phone number'
    }
    if (!form.reservation_date) {
      errs.reservation_date = lang === 'ar' ? 'التاريخ مطلوب' : 'Date is required'
    } else {
      const today = new Date().toISOString().split('T')[0]
      if (form.reservation_date < today) errs.reservation_date = lang === 'ar' ? 'لا يمكن حجز تاريخ ماضي' : 'Cannot book a past date'
    }
    if (!form.reservation_time) errs.reservation_time = lang === 'ar' ? 'الوقت مطلوب' : 'Time is required'
    if (!form.table_id) errs.table_id = lang === 'ar' ? 'اختر طاولة' : 'Select a table'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSubmitting(true)

    const { error } = await supabase.from('reservations').insert([{
      table_id: form.table_id,
      customer_name: form.customer_name,
      phone: form.phone,
      reservation_date: form.reservation_date,
      reservation_time: form.reservation_time,
      guests: form.guests,
      notes: form.notes,
    }])

    if (!error) {
      await supabase
        .from('tables')
        .update({ status: 'reserved' })
        .eq('id', form.table_id)

      setSuccess(true)
      setErrors({})
      setForm({
        customer_name: '',
        phone: '',
        reservation_date: '',
        reservation_time: '',
        guests: 2,
        table_id: '',
        notes: '',
      })
      fetchTables()
      setTimeout(() => setSuccess(false), 4000)
    } else {
      setErrors({ submit: lang === 'ar' ? 'حدث خطأ، حاول مرة أخرى' : 'An error occurred, please try again' })
    }
    setSubmitting(false)
  }

  const statusLabels = {
    available: t.reservation.available,
    reserved: t.reservation.reserved,
    occupied: t.reservation.occupied,
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl font-black text-[#111] mb-5">
            {t.reservation.title}
          </h1>
          <p className="text-lg text-[#888] max-w-lg mx-auto">
            {t.reservation.subtitle}
          </p>
        </div>

        {success && (
          <div className="mb-10 p-5 rounded-[10px] border-2 border-[#111] bg-white flex items-center gap-4 animate-fade-in-up">
            <div className="w-10 h-10 rounded-[10px] bg-[#111] flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-white" />
            </div>
            <p className="text-[#111] font-bold">{t.reservation.success}</p>
          </div>
        )}

        {/* Table Selection */}
        <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-lg font-bold text-[#111] mb-6 flex items-center gap-2">
            <CalendarDays className="w-5 h-5" />
            {t.reservation.table}
          </h2>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-28 bg-[#f5f5f5] rounded-[10px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {tables.map((table) => (
                <button
                  key={table.id}
                  disabled={table.status !== 'available'}
                  onClick={() => setForm(prev => ({ ...prev, table_id: table.id }))}
                  className={`relative p-5 rounded-[10px] border-2 transition-all duration-200 text-start ${
                    form.table_id === table.id
                      ? 'border-[#111] bg-[#111] text-white'
                      : table.status === 'available'
                      ? 'border-[#ddd] bg-white hover:border-[#111] cursor-pointer'
                      : 'border-[#eee] bg-[#fafafa] opacity-40 cursor-not-allowed'
                  }`}
                >
                  <div className={`text-2xl font-black mb-1 ${form.table_id === table.id ? 'text-white' : 'text-[#111]'}`}>
                    #{table.table_number}
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${form.table_id === table.id ? 'text-white/70' : 'text-[#888]'}`}>
                    <Users className="w-3.5 h-3.5" />
                    {table.seats} {t.reservation.seats}
                  </div>
                  <span className={`absolute top-2 end-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    form.table_id === table.id
                      ? 'bg-white/20 text-white'
                      : table.status === 'available'
                      ? 'bg-[#f0f0f0] text-[#666]'
                      : 'bg-[#f0f0f0] text-[#aaa]'
                  }`}>
                    {statusLabels[table.status]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Reservation Form */}
        <form onSubmit={handleSubmit} className="card-clean p-8 sm:p-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {errors.submit && (
            <div className="mb-6 p-4 rounded-[10px] border-2 border-red-400 bg-red-50">
              <p className="text-red-600 text-sm font-semibold">{errors.submit}</p>
            </div>
          )}
          {errors.table_id && (
            <div className="mb-6 p-3 rounded-[10px] border border-red-300 bg-red-50">
              <p className="text-red-500 text-xs font-bold">{errors.table_id}</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.name}</label>
              <input
                type="text"
                value={form.customer_name}
                onChange={e => { setForm(prev => ({ ...prev, customer_name: e.target.value })); setErrors(prev => ({ ...prev, customer_name: '' })) }}
                placeholder={t.reservation.namePlaceholder}
                className={`input-clean ${errors.customer_name ? '!border-red-400' : ''}`}
              />
              {errors.customer_name && <p className="text-red-500 text-xs mt-2 font-semibold">{errors.customer_name}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.phone}</label>
              <input
                type="tel"
                value={form.phone}
                onChange={e => { setForm(prev => ({ ...prev, phone: e.target.value })); setErrors(prev => ({ ...prev, phone: '' })) }}
                placeholder={t.reservation.phonePlaceholder}
                className={`input-clean ${errors.phone ? '!border-red-400' : ''}`}
                dir="ltr"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-2 font-semibold">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.date}</label>
              <input
                type="date"
                value={form.reservation_date}
                onChange={e => { setForm(prev => ({ ...prev, reservation_date: e.target.value })); setErrors(prev => ({ ...prev, reservation_date: '' })) }}
                min={new Date().toISOString().split('T')[0]}
                className={`input-clean ${errors.reservation_date ? '!border-red-400' : ''}`}
              />
              {errors.reservation_date && <p className="text-red-500 text-xs mt-2 font-semibold">{errors.reservation_date}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.time}</label>
              <input
                type="time"
                value={form.reservation_time}
                onChange={e => { setForm(prev => ({ ...prev, reservation_time: e.target.value })); setErrors(prev => ({ ...prev, reservation_time: '' })) }}
                className={`input-clean ${errors.reservation_time ? '!border-red-400' : ''}`}
              />
              {errors.reservation_time && <p className="text-red-500 text-xs mt-2 font-semibold">{errors.reservation_time}</p>}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.guests}</label>
              <select
                value={form.guests}
                onChange={e => setForm(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                className="input-clean"
              >
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-bold text-[#111] mb-3">{t.reservation.notes}</label>
            <textarea
              value={form.notes}
              onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
              placeholder={t.reservation.notesPlaceholder}
              rows={3}
              className="input-clean resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-outline w-full !py-4 !text-lg mt-8"
          >
            {submitting ? '...' : t.reservation.submit}
          </button>
        </form>
      </div>
    </div>
  )
}
