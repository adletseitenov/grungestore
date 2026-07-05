import { createContext, useContext, useEffect, useState } from 'react'

// Per the design, headings/nav stay EN in both languages; the toggle swaps RU copy.
const STRINGS = {
  ru: {
    heroEyebrow: 'Almaty — Concept store guide',
    heroSubtitle:
      'Каталог независимых концепт-сторов Алматы — от архивного гранжа до тихой роскоши и ювелирных находок.',
    viewCatalog: 'Смотреть каталог',
    storesCount: '4 независимых пространства',
    pullQuote: '«Концепт-стор — это не полка с вещами. Это точка зрения, которую можно унести домой.»',
    editorialBody:
      'От архивного гранжа Grunge Space до тихой роскоши Sauvage Outlet — редакция Scene каждый месяц отбирает вещи, истории и витрины, ради которых стоит выйти из дома.',
    catalogSubtitle: 'Все товары четырёх сторов Алматы в одном месте.',
    nothingFound: 'Ничего не найдено — попробуйте снять фильтры.',
    sortLabel: 'Сортировка',
    sortNew: 'Новинки',
    sortPriceAsc: 'Цена по возрастанию',
    sortPriceDesc: 'Цена по убыванию',
    priceUnder: 'До 200 000 ₸',
    priceMid: '200 000 – 400 000 ₸',
    priceOver: 'Свыше 400 000 ₸',
    instagramCta: 'Смотреть в Instagram стора',
    footerCity: 'Алматы, KZ',
  },
  en: {
    heroEyebrow: 'Almaty — Concept store guide',
    heroSubtitle:
      'A guide to Almaty’s independent concept stores — from archive grunge to quiet luxury and rare jewellery finds.',
    viewCatalog: 'Explore catalog',
    storesCount: '4 independent spaces',
    pullQuote: '“A concept store is not a shelf of things. It is a point of view you can take home.”',
    editorialBody:
      'From Grunge Space’s archive grunge to Sauvage Outlet’s quiet luxury — every month the Scene editors select the pieces, stories and shop windows worth leaving the house for.',
    catalogSubtitle: 'Every piece from four Almaty stores in one place.',
    nothingFound: 'Nothing found — try clearing the filters.',
    sortLabel: 'Sort',
    sortNew: 'New in',
    sortPriceAsc: 'Price: low to high',
    sortPriceDesc: 'Price: high to low',
    priceUnder: 'Under 200 000 ₸',
    priceMid: '200 000 – 400 000 ₸',
    priceOver: 'Over 400 000 ₸',
    instagramCta: 'View on the store’s Instagram',
    footerCity: 'Almaty, KZ',
  },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('scene-lang') === 'en' ? 'en' : 'ru'
    } catch {
      return 'ru'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('scene-lang', lang)
    } catch {
      /* private mode */
    }
  }, [lang])

  const t = (key) => STRINGS[lang][key] ?? key
  // pick a localized field pair off a data object: field(store, 'desc') -> descRu / descEn
  const field = (obj, base) => (lang === 'en' ? obj[base + 'En'] : obj[base + 'Ru'])

  return <LangContext.Provider value={{ lang, setLang, t, field }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

export { STRINGS }
