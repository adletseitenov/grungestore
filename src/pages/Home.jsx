import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { stores } from '../data.js'
import { eyebrow, btnPrimary } from '../ui.js'
import Navbar from '../components/Navbar.jsx'
import StoreCard from '../components/StoreCard.jsx'
import Placeholder from '../components/Placeholder.jsx'

export default function Home() {
  const { t } = useLang()
  return (
    <main>
      <Navbar />

      {/* hero */}
      <section className="border-b border-hairline px-5 pb-12 pt-14 text-center md:px-16 md:pb-[100px] md:pt-[120px]">
        <div className={eyebrow + ' mb-4 tracking-[0.2em] md:mb-6'}>{t('heroEyebrow')}</div>
        <h1 className="font-display text-[68px] italic leading-[0.95] md:text-[140px]">Scene</h1>
        <p className="mx-auto mt-5 max-w-[620px] text-sm leading-relaxed text-cream-soft md:mt-8 md:text-lg">
          {t('heroSubtitle')}
        </p>
        <Link to="/catalog" className={btnPrimary + ' mt-6 md:mt-10'}>
          {t('viewCatalog')} →
        </Link>
      </section>

      {/* stores */}
      <section id="stores" className="border-b border-hairline px-5 py-10 md:px-16 md:py-[100px]">
        <div className="mb-5 flex items-baseline justify-between md:mb-12">
          <h2 className="font-sans text-xl font-extrabold uppercase md:text-[32px]">Stores</h2>
          <span className="text-xs text-cream-mute">{t('storesCount')}</span>
        </div>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.3fr_1fr] md:gap-6">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>

      {/* selected / editorial */}
      <section className="grid items-center gap-5 border-b border-hairline px-5 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-16 md:py-[100px]">
        <Placeholder accent="#4B3B72" angle={155} to="#141311" className="aspect-4/5" />
        <div>
          <div className={eyebrow + ' mb-3.5 md:mb-5'}>Selected — 03.2026</div>
          <blockquote className="font-display text-[22px] italic leading-[1.3] md:text-[38px] md:leading-[1.25]">
            {t('pullQuote')}
          </blockquote>
          <p className="mt-4 max-w-[480px] text-sm leading-[1.7] text-cream-mute md:mt-7 md:text-[15px]">
            {t('editorialBody')}
          </p>
        </div>
      </section>
    </main>
  )
}
