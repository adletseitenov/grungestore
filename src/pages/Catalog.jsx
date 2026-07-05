import { useMemo, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { stores, products, applyFilters, CATEGORIES, categoryLabel } from '../data.js'
import { chipOn, chipOff } from '../ui.js'
import Navbar from '../components/Navbar.jsx'
import ProductCard from '../components/ProductCard.jsx'

function Chip({ active, muted, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={active ? chipOn : chipOff + (muted ? ' text-cream-mute hover:text-cream' : ' text-cream')}
    >
      {children}
    </button>
  )
}

export default function Catalog() {
  const { lang, t } = useLang()
  const [store, setStore] = useState('all')
  const [category, setCategory] = useState('all')
  const [price, setPrice] = useState('all')
  const [sort, setSort] = useState('new')

  const items = useMemo(
    () => applyFilters(products, { store, category, price, sort }),
    [store, category, price, sort],
  )

  const priceOptions = [
    ['under', t('priceUnder')],
    ['mid', t('priceMid')],
    ['over', t('priceOver')],
  ]

  return (
    <main>
      <Navbar />

      <div className="px-5 pb-5 pt-7 md:px-16 md:pb-10 md:pt-16">
        <h1 className="font-sans text-[28px] font-extrabold uppercase md:text-[44px]">Catalog</h1>
        <p className="mt-2 text-xs text-cream-mute md:mt-2.5 md:text-[15px]">{t('catalogSubtitle')}</p>
      </div>

      {/* filters */}
      <div className="border-b border-hairline px-5 pb-5 md:px-16 md:pb-8">
        <div className="flex items-center gap-2.5 no-scrollbar overflow-x-auto md:flex-wrap md:overflow-visible md:pb-0">
          <Chip active={store === 'all'} onClick={() => setStore('all')}>
            All stores
          </Chip>
          {stores.map((s) => (
            <Chip key={s.id} active={store === s.id} onClick={() => setStore(s.id)}>
              {s.name}
            </Chip>
          ))}
          <label className="ml-auto flex shrink-0 cursor-pointer items-center gap-1.5 pl-4 text-[11px] uppercase tracking-[0.08em] text-cream-mute">
            <span>{t('sortLabel')}:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="cursor-pointer appearance-none bg-transparent uppercase tracking-[0.08em] outline-none [&>option]:bg-panel [&>option]:text-cream"
            >
              <option value="new">{t('sortNew')}</option>
              <option value="asc">{t('sortPriceAsc')}</option>
              <option value="desc">{t('sortPriceDesc')}</option>
            </select>
            <span>▾</span>
          </label>
        </div>
        <div className="mt-3 flex items-center gap-2.5 no-scrollbar overflow-x-auto md:flex-wrap md:overflow-visible md:pb-0">
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              muted
              active={category === c}
              onClick={() => setCategory(category === c ? 'all' : c)}
            >
              {categoryLabel(c, lang)}
            </Chip>
          ))}
          <span className="w-2 shrink-0" />
          {priceOptions.map(([key, label]) => (
            <Chip key={key} muted active={price === key} onClick={() => setPrice(price === key ? 'all' : key)}>
              {label}
            </Chip>
          ))}
        </div>
      </div>

      {/* grid */}
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-5 px-5 py-6 pb-10 md:grid-cols-4 md:gap-x-6 md:gap-y-7 md:px-16 md:py-12 md:pb-20">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} variant="catalog" />
        ))}
        {items.length === 0 && (
          <p className="col-span-2 py-10 text-sm text-cream-mute md:col-span-4">{t('nothingFound')}</p>
        )}
      </div>
    </main>
  )
}
