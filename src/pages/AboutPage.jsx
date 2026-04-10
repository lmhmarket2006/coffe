import { useLanguage } from '../context/LanguageContext'
import { Coffee, Heart, Users, Award, Clock, MapPin } from 'lucide-react'

export default function AboutPage() {
  const { lang } = useLanguage()

  const t = {
    title: lang === 'ar' ? 'من نحن' : 'About Us',
    subtitle: lang === 'ar' ? 'قصتنا وشغفنا بالقهوة' : 'Our Story & Passion for Coffee',
    storyTitle: lang === 'ar' ? 'قصتنا' : 'Our Story',
    storyText: lang === 'ar'
      ? 'بدأ مقهى تقدمي كحلم بسيط: تقديم أفضل تجربة قهوة في الكويت. منذ افتتاحنا، نلتزم باختيار أجود حبوب البن من مصادر مستدامة حول العالم، ونحمصها بعناية فائقة لضمان نكهة استثنائية في كل كوب. نحن نؤمن بأن القهوة أكثر من مشروب — إنها تجربة تجمع بين الفن والعلم والشغف.'
      : 'Progressive Café started as a simple dream: delivering the finest coffee experience in Kuwait. Since our opening, we are committed to selecting the finest coffee beans from sustainable sources around the world, carefully roasting them to ensure an exceptional flavor in every cup. We believe that coffee is more than a drink — it is an experience that combines art, science, and passion.',
    visionTitle: lang === 'ar' ? 'رؤيتنا' : 'Our Vision',
    visionText: lang === 'ar'
      ? 'نسعى لأن نكون الوجهة الأولى لعشاق القهوة المميزة في المنطقة، من خلال تقديم تجربة فريدة تجمع بين الجودة العالية والأجواء العصرية والخدمة الاستثنائية.'
      : 'We strive to be the number one destination for specialty coffee lovers in the region, by offering a unique experience that combines high quality, modern atmosphere, and exceptional service.',
    valuesTitle: lang === 'ar' ? 'قيمنا' : 'Our Values',
    locationTitle: lang === 'ar' ? 'موقعنا' : 'Our Location',
    locationText: lang === 'ar' ? 'الكويت — شارع الخليج' : 'Kuwait — Gulf Street',
    hoursTitle: lang === 'ar' ? 'ساعات العمل' : 'Working Hours',
    hours: lang === 'ar' ? 'يومياً من ٧ صباحاً حتى ١٢ منتصف الليل' : 'Daily from 7 AM to 12 AM',
  }

  const values = [
    {
      icon: Coffee,
      title: lang === 'ar' ? 'جودة استثنائية' : 'Exceptional Quality',
      text: lang === 'ar' ? 'نختار أجود حبوب البن ونحمصها بعناية' : 'We select the finest beans and roast them with care',
    },
    {
      icon: Heart,
      title: lang === 'ar' ? 'شغف حقيقي' : 'True Passion',
      text: lang === 'ar' ? 'كل كوب يعكس حبنا وتفانينا في عملنا' : 'Every cup reflects our love and dedication',
    },
    {
      icon: Users,
      title: lang === 'ar' ? 'ضيافة دافئة' : 'Warm Hospitality',
      text: lang === 'ar' ? 'نستقبلكم دائماً بابتسامة وخدمة مميزة' : 'We always welcome you with a smile and premium service',
    },
    {
      icon: Award,
      title: lang === 'ar' ? 'تميّز مستمر' : 'Continuous Excellence',
      text: lang === 'ar' ? 'نطور أنفسنا باستمرار لتقديم الأفضل' : 'We continuously improve to deliver the best',
    },
  ]

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl sm:text-6xl font-black text-[#111] mb-5">
            {t.title}
          </h1>
          <p className="text-lg text-[#888] max-w-lg mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Our Story */}
        <div className="mb-20 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-black text-[#111] mb-6">{t.storyTitle}</h2>
          <p className="text-[#555] leading-loose text-base">
            {t.storyText}
          </p>
        </div>

        {/* Vision */}
        <div className="mb-20 p-8 sm:p-10 card-clean animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <h2 className="text-2xl font-black text-[#111] mb-6">{t.visionTitle}</h2>
          <p className="text-[#555] leading-loose text-base">
            {t.visionText}
          </p>
        </div>

        {/* Values */}
        <div className="mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-black text-[#111] mb-10 text-center">{t.valuesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="card-clean p-8 text-center">
                <div className="w-14 h-14 mx-auto mb-5 rounded-[10px] border border-[#eee] flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-[#111]" />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-3">{v.title}</h3>
                <p className="text-sm text-[#888] leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Location & Hours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <div className="card-clean p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-[10px] border border-[#eee] flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#111]" />
              </div>
              <h3 className="text-lg font-bold text-[#111]">{t.locationTitle}</h3>
            </div>
            <p className="text-[#666] text-sm">{t.locationText}</p>
            <div className="mt-6 rounded-[10px] overflow-hidden border border-[#eee] h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27838.77!2d47.97!3d29.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9c6b16b3b3ad%3A0x8a5e010e5a0f6c11!2sGulf%20Road%2C%20Kuwait!5e0!3m2!1sen!2skw!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="location"
              />
            </div>
          </div>

          <div className="card-clean p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-[10px] border border-[#eee] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#111]" />
              </div>
              <h3 className="text-lg font-bold text-[#111]">{t.hoursTitle}</h3>
            </div>
            <p className="text-[#666] text-sm mb-8">{t.hours}</p>

            <div className="space-y-4">
              {[
                { day: lang === 'ar' ? 'السبت — الخميس' : 'Saturday — Thursday', time: '7:00 AM — 12:00 AM' },
                { day: lang === 'ar' ? 'الجمعة' : 'Friday', time: '2:00 PM — 12:00 AM' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-[#eee] last:border-none">
                  <span className="text-sm font-semibold text-[#111]">{item.day}</span>
                  <span className="text-sm text-[#888]" dir="ltr">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
