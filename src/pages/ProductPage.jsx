import { Link, Navigate, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { getStore, products, instagramUrl, categoryLabel } from '../data.js'
import { btnPrimary } from '../ui.js'
import Navbar from '../components/Navbar.jsx'
import Placeholder from '../components/Placeholder.jsx'
import ProductCard from '../components/ProductCard.jsx'

const THUMBS = [
  [160, 0.9],
  [200, 0.75],
  [120, 0.6],
  [80, 0.45],
]

export default function ProductPage() {
  const { id } = useParams()
  const { lang, t, field } = useLang()
  const product = products.find((p) => p.id === id)
  if (!product) return <Navigate to="/catalog" replace />

  const store = getStore(product.storeId)
  const related = products.filter((p) => p.storeId === product.storeId && p.id !== id).slice(0, 3)

  return (
    <main>
      <Navbar variant="back" backTo={`/store/${store.id}`} backLabel={`← ${store.name}`} />

      <div className="grid gap-8 px-5 py-5 md:grid-cols-2 md:gap-16 md:px-16 md:py-16">
        {/* gallery */}
        <div>
          <Placeholder accent={product.storeAccent} angle={160} className="mb-2.5 aspect-4/5 md:mb-4" />
          <div className="grid grid-cols-4 gap-2 md:gap-3">
            {THUMBS.map(([angle, opacity]) => (
              <Placeholder
                key={angle}
                accent={product.storeAccent}
                angle={angle}
                to="#1B1917"
                className="aspect-square"
                style={{ opacity }}
              />
            ))}
          </div>
        </div>

        {/* info */}
        <div>
          <Link
            to={`/store/${store.id}`}
            className="border-b border-brass text-[10px] uppercase tracking-[0.12em] text-brass transition-colors duration-300 hover:text-cream md:text-[11px]"
          >
            {store.name}
          </Link>
          <h1 className="mt-3.5 font-display text-[28px] italic leading-[1.15] md:mt-5 md:text-[44px] md:leading-[1.1]">
            {field(product, 'name')}
          </h1>
          <div className="mt-2 text-xs text-cream-mute md:mt-2.5 md:text-[13px]">
            {categoryLabel(product.category, lang)} · {product.brand}
          </div>
          <div className="mt-4 text-xl md:mt-6 md:text-[26px]">{product.priceLabel}</div>

          <div className="mt-6 md:mt-9">
            <div className="mb-2.5 text-[10px] uppercase tracking-[0.12em] text-cream-mute md:mb-3 md:text-[11px]">
              Size
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="border border-cream/30 px-3.5 py-2 text-[11px] text-cream md:px-4 md:py-[9px] md:text-xs"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 max-w-[460px] text-[13px] leading-[1.75] text-cream-soft md:mt-9 md:text-[15px]">
            {field(product, 'desc')}
          </p>

          <a
            href={instagramUrl(store.instagram)}
            target="_blank"
            rel="noreferrer"
            className={btnPrimary + ' mt-7 block text-center md:mt-9 md:inline-block'}
          >
            {t('instagramCta')}
          </a>

          {/* more from this store */}
          <div className="mt-10 border-t border-hairline pt-6 md:mt-16 md:pt-8">
            <h2 className="mb-3.5 font-sans text-[13px] font-bold uppercase md:mb-5 md:text-sm">
              More from this store
            </h2>
            <div className="grid grid-cols-3 gap-2.5 md:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} variant="related" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
