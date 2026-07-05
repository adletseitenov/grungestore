import { describe, expect, it } from 'vitest'
import {
  CATEGORIES,
  CATEGORY_EN,
  applyFilters,
  formatTenge,
  getStore,
  products,
  stores,
} from './data.js'
import { STRINGS } from './i18n.jsx'

describe('data integrity', () => {
  it('every product belongs to an existing store', () => {
    for (const p of products) expect(getStore(p.storeId), p.id).toBeTruthy()
  })

  it('each store has at least 6 products', () => {
    for (const s of stores) {
      const count = products.filter((p) => p.storeId === s.id).length
      expect(count, s.id).toBeGreaterThanOrEqual(6)
    }
  })

  it('all products and stores carry complete RU/EN copy', () => {
    for (const p of products) {
      expect(p.nameRu, p.id).toBeTruthy()
      expect(p.nameEn, p.id).toBeTruthy()
      expect(p.descRu, p.id).toBeTruthy()
      expect(p.descEn, p.id).toBeTruthy()
    }
    for (const s of stores) {
      for (const key of ['descRu', 'descEn', 'editorialRu', 'editorialEn', 'addressRu', 'addressEn']) {
        expect(s[key], `${s.id}.${key}`).toBeTruthy()
      }
    }
  })

  it('every product category is known and translated', () => {
    for (const p of products) {
      expect(CATEGORIES, p.id).toContain(p.category)
      expect(CATEGORY_EN[p.category], p.id).toBeTruthy()
    }
  })

  it('formats tenge prices', () => {
    const label = formatTenge(385000)
    expect(label.endsWith('₸')).toBe(true)
    expect(label.replace(/\s| | /g, '')).toBe('385000₸')
  })
})

describe('catalog filters', () => {
  it('filters by store, category and price together', () => {
    const out = applyFilters(products, { store: 'grunge-space', category: 'Аксессуары', price: 'under' })
    expect(out.length).toBeGreaterThan(0)
    for (const p of out) {
      expect(p.storeId).toBe('grunge-space')
      expect(p.category).toBe('Аксессуары')
      expect(p.price).toBeLessThan(200000)
    }
  })

  it('sorts by price both ways without mutating input order semantics', () => {
    const asc = applyFilters(products, { sort: 'asc' }).map((p) => p.price)
    const desc = applyFilters(products, { sort: 'desc' }).map((p) => p.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    expect(desc).toEqual([...desc].sort((a, b) => b - a))
  })

  it('returns everything with default filters', () => {
    expect(applyFilters(products)).toHaveLength(products.length)
  })
})

describe('i18n dictionary', () => {
  it('ru and en have identical key sets', () => {
    expect(Object.keys(STRINGS.ru).sort()).toEqual(Object.keys(STRINGS.en).sort())
  })
})
