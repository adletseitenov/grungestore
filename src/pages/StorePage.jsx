import { Navigate, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { getStore, products, instagramUrl } from '../data.js'
import { eyebrow } from '../ui.js'
import Navbar from '../components/Navbar.jsx'
import Placeholder from '../components/Placeholder.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function StorePage() {
  const { id } = useParams()
  const { field } = useLang()
  const store = getStore(id)
  if (!store) return <Navigate to="/" replace />

  const storeProducts = products.filter((p) => p.storeId === id)
  const contacts = [
    [instagramUrl(store.instagram), store.instagram],
    ...(store.telegram ? [[store.telegram, store.telegram.replace('https://', '')]] : []),
    ...(store.whatsapp ? [[store.whatsapp, 'WhatsApp']] : []),
  ]
  const contactLinks = (wrap, cls) => (
    <div className={wrap}>
      {contacts.map(([href, label]) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" className={cls}>
          {label}
        </a>
      ))}
    </div>
  )

  return (
    <main>
      <Navbar variant="back" backTo="/" backLabel="← All stores" />

      {/* cover */}
      <section className="relative h-[260px] md:h-[420px]">
        <Placeholder accent={store.accent} angle={165} to="#14100F" className="h-full" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 55%)' }}
        />
        <div className="absolute bottom-5 left-5 md:bottom-12 md:left-16">
          <h1 className="font-display text-[40px] italic leading-none text-cream-hi md:text-[80px]">
            {store.name}
          </h1>
          <p className="mt-2 text-[11px] text-cream-dim md:mt-3 md:text-sm">{store.tagline}</p>
        </div>
        <div className="absolute bottom-12 right-16 hidden text-right md:block">
          <div className="text-xs text-cream-dim">{field(store, 'address')}</div>
          {contactLinks(
            'mt-1.5 flex flex-col items-end gap-1',
            'border-b border-cream-hi/50 text-xs text-cream-hi transition-colors duration-300 hover:border-cream-hi',
          )}
        </div>
      </section>

      {/* description + brands */}
      <section className="grid gap-6 border-b border-hairline px-5 py-6 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-16 md:py-16">
        <div>
          <div className="mb-4 md:hidden">
            <div className="text-[11px] text-cream-mute">{field(store, 'address')}</div>
            {contactLinks('mt-1.5 flex flex-wrap gap-x-4 gap-y-1', 'border-b border-cream/40 text-xs text-cream')}
          </div>
          <p className="max-w-[560px] text-sm leading-[1.7] text-cream-soft md:text-lg">
            {field(store, 'desc')}
          </p>
        </div>
        <div>
          <div className="mb-4 text-[11px] uppercase tracking-[0.14em] text-cream-mute">
            Направление / Brands
          </div>
          <div className="flex flex-wrap gap-2 md:gap-2.5">
            {store.brands.map((brand) => (
              <span
                key={brand}
                className="border border-chipline px-3 py-1.5 text-[10px] tracking-[0.04em] text-cream md:px-4 md:py-2 md:text-xs"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* products */}
      <section className="border-b border-hairline px-5 py-7 md:px-16 md:py-20">
        <h2 className="mb-4 font-sans text-lg font-extrabold uppercase md:mb-10 md:text-[28px]">
          In this store
        </h2>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-5 md:gap-6">
          {storeProducts.map((p) => (
            <ProductCard key={p.id} product={p} variant="store" />
          ))}
        </div>
      </section>

      {/* editorial */}
      <section className="px-5 py-7 md:px-16 md:py-20">
        <div className={eyebrow + ' mb-3.5 md:mb-6'}>Editorial</div>
        <p className="max-w-[820px] font-display text-lg italic leading-[1.5] md:text-[30px]">
          {field(store, 'editorial')}
        </p>
      </section>
    </main>
  )
}
