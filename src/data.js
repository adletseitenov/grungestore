// Demo data for Scene — Almaty concept-store aggregator.
// Based on the Claude Design scene export, extended with EN copy and one extra
// product per store (the brief asks for 6+ per store).

export const stores = [
  {
    id: 'grunge-space',
    name: 'Grunge Space',
    tagline: 'Total black. Archive of avant-garde.',
    descRu:
      'Пространство для тех, кто ищет не вещь, а высказывание: архивный Thom Browne, деконструкция Yohji Yamamoto, чёрное на чёрном без компромиссов.',
    descEn:
      'A space for those looking for a statement, not just a garment: archive Thom Browne, Yohji Yamamoto deconstruction, black on black without compromise.',
    addressRu: 'Алматы, ул. Каппарова, 404',
    addressEn: 'Almaty, Kapparov St, 404',
    instagram: '@grunge.spc',
    accent: '#7A3B2E',
    accentSoft: '#3A231F',
    brands: ['Thom Browne', 'Yohji Yamamoto', 'Comme des Garçons', 'Rick Owens', 'Ann Demeulemeester'],
    editorialRu:
      'Здесь одежда — не сезонная витрина, а архив идей: жёсткие силуэты, разобранные швы, дисциплина чёрного цвета. Grunge Space собирает вещи, которые не устаревают, потому что никогда не были модными в привычном смысле.',
    editorialEn:
      'Clothing here is not a seasonal shop window but an archive of ideas: hard silhouettes, undone seams, the discipline of black. Grunge Space collects pieces that never age because they were never fashionable in the usual sense.',
  },
  {
    id: 'sauvage-outlet',
    name: 'Sauvage Outlet',
    tagline: 'Quiet luxury, considered edit.',
    descRu:
      'Винтажный люкс и отобранные вещи для тех, кто не гонится за логотипом: сдержанный крой, благородные ткани, вневременной гардероб.',
    descEn:
      'Vintage luxury and a considered edit for those who do not chase logos: restrained cuts, noble fabrics, a timeless wardrobe.',
    addressRu: 'Алматы, ул. Кажымукана, 49, ЖК Royal',
    addressEn: 'Almaty, Kazhymukan St, 49, Royal residence',
    instagram: '@sauvage.outlet',
    // real contacts from the SAUVAGE VINTAGE channel (t.me/LuiLeiAlmaty)
    telegram: 'https://t.me/LuiLeiAlmaty',
    whatsapp: 'https://wa.me/77710562920',
    accent: '#B4934F',
    accentSoft: '#3A311F',
    brands: ['The Row', 'Brunello Cucinelli', 'Bottega Veneta', 'Jil Sander', 'Giorgio Armani', 'Tom Ford', 'Yves Saint Laurent'],
    editorialRu:
      'Sauvage Outlet — это гардероб без шума: кашемир, лён и кожа вместо принтов и логотипов. Здесь роскошь измеряется тканью и посадкой, а не узнаваемостью бренда.',
    editorialEn:
      'Sauvage Outlet is a wardrobe without noise: cashmere, linen and leather instead of prints and logos. Here luxury is measured in fabric and fit, not brand recognition.',
  },
  {
    id: 'intellect',
    name: 'Intellect',
    tagline: 'Minimal forms, exact tailoring.',
    descRu:
      'Интеллектуальный минимализм — чистые линии и точный крой для тех, кто носит одежду, а не бренд.',
    descEn:
      'Intellectual minimalism — clean lines and exact tailoring for those who wear clothes, not brands.',
    addressRu: 'Алматы, пр-т Аль-Фараби, 77/8, ТЦ Esentai Mall',
    addressEn: 'Almaty, Al-Farabi Ave, 77/8, Esentai Mall',
    instagram: '@store.intellect',
    accent: '#4B5563',
    accentSoft: '#22262B',
    brands: ['Jacquemus', 'Ami Paris', 'Studio Nicholson', 'Ralph Lauren', 'Khaite'],
    editorialRu:
      'Intellect собирает бренды, которые думают формой раньше, чем цветом. Никакой избыточности — только структура, пропорция и ткань, которой не нужен логотип, чтобы иметь вес.',
    editorialEn:
      'Intellect collects brands that think in form before colour. No excess — only structure, proportion and fabric that needs no logo to carry weight.',
  },
  {
    id: 'galerie-185',
    name: 'Galerie 185',
    tagline: 'A secret treasury of objects.',
    descRu:
      'Тайная сокровищница аксессуаров и украшений — редкие находки, о которых узнают только свои.',
    descEn:
      'A secret treasury of accessories and jewellery — rare finds known only to insiders.',
    addressRu: 'Алматы, ул. Каппарова, 185',
    addressEn: 'Almaty, Kapparov St, 185',
    instagram: '@galerie_185',
    accent: '#6E1E28',
    accentSoft: '#2A1418',
    brands: ['Tom Ford', 'Balenciaga', 'Giuseppe Zanotti', 'Amina Muaddi', 'Alexander McQueen'],
    editorialRu:
      'Galerie 185 устроена как кунсткамера: украшения, сумки и обувь здесь — не аксессуары, а редкости. Заходишь за одной вещью, выходишь с историей, которую больше нигде не найти.',
    editorialEn:
      'Galerie 185 is arranged like a cabinet of curiosities: jewellery, bags and shoes here are not accessories but rarities. You come in for one piece and leave with a story you will find nowhere else.',
  },
]

const rawProducts = [
  { id: 'gs-coat', storeId: 'grunge-space', brand: 'Thom Browne', nameRu: 'Твидовое пальто оверсайз', nameEn: 'Oversized tweed coat', category: 'Верхняя одежда', price: 385000, sizes: ['46', '48', '50'], descRu: 'Шерстяной твид в клетку, свободный силуэт, отстёгивающийся капюшон.', descEn: 'Checked wool tweed, relaxed silhouette, detachable hood.' },
  { id: 'gs-dress', storeId: 'grunge-space', brand: 'Yohji Yamamoto', nameRu: 'Асимметричное платье-драп', nameEn: 'Asymmetric draped wool dress', category: 'Одежда', price: 342000, sizes: ['XS', 'S', 'M'], descRu: 'Шерстяной драп, несимметричный крой, скрытая система завязок.', descEn: 'Wool drap, asymmetric cut, hidden tie system.' },
  { id: 'gs-jacket', storeId: 'grunge-space', brand: 'Comme des Garçons', nameRu: 'Жакет деконструированного кроя', nameEn: 'Deconstructed jacket', category: 'Верхняя одежда', price: 298000, sizes: ['S', 'M', 'L'], descRu: 'Чёрный жакет со смещённой конструкцией плеча и подкладкой контрастного цвета.', descEn: 'Black jacket with displaced shoulder construction and contrast lining.' },
  { id: 'gs-boots', storeId: 'grunge-space', brand: 'Rick Owens', nameRu: 'Ботинки Geobasket', nameEn: 'Geobasket boots', category: 'Обувь', price: 410000, sizes: ['41', '42', '43', '44'], descRu: 'Чёрная кожа, скрытая платформа, культовый силуэт бренда.', descEn: 'Black leather, hidden platform, the label’s cult silhouette.' },
  { id: 'gs-belt', storeId: 'grunge-space', brand: 'Ann Demeulemeester', nameRu: 'Кожаный ремень с кольцами', nameEn: 'Leather ring belt', category: 'Аксессуары', price: 89000, sizes: ['One size'], descRu: 'Тонкая кожа, двойное кольцо, состаренная фурнитура.', descEn: 'Thin leather, double ring, aged hardware.' },
  { id: 'gs-scarf', storeId: 'grunge-space', brand: 'Yohji Yamamoto', nameRu: 'Шарф-плед из шерсти', nameEn: 'Wool blanket scarf', category: 'Аксессуары', price: 96000, sizes: ['One size'], descRu: 'Чёрная шерсть крупной вязки, необработанный край, длина 220 см.', descEn: 'Chunky black wool, raw edge, 220 cm long.' },

  { id: 'so-sweater', storeId: 'sauvage-outlet', brand: 'The Row', nameRu: 'Кашемировый свитер прямого кроя', nameEn: 'Straight-cut cashmere sweater', category: 'Одежда', price: 265000, sizes: ['XS', 'S', 'M', 'L'], descRu: 'Кремовый кашемир высшей плотности, минималистичная посадка.', descEn: 'Cream cashmere of the highest density, minimalist fit.' },
  { id: 'so-blazer', storeId: 'sauvage-outlet', brand: 'Brunello Cucinelli', nameRu: 'Льняной блейзер свободного кроя', nameEn: 'Unstructured linen blazer', category: 'Верхняя одежда', price: 478000, sizes: ['46', '48', '50', '52'], descRu: 'Лён высшего качества, ручная строчка, свободная посадка.', descEn: 'Finest linen, hand stitching, relaxed fit.' },
  { id: 'so-bag', storeId: 'sauvage-outlet', brand: 'Bottega Veneta', nameRu: 'Сумка Intrecciato мини', nameEn: 'Intrecciato mini bag', category: 'Сумки', price: 520000, sizes: ['One size'], descRu: 'Плетёная кожа тёмно-коричневого оттенка, съёмный ремень.', descEn: 'Woven dark-brown leather, detachable strap.' },
  { id: 'so-pants', storeId: 'sauvage-outlet', brand: 'Jil Sander', nameRu: 'Широкие брюки из шерсти', nameEn: 'Wide wool trousers', category: 'Одежда', price: 210000, sizes: ['S', 'M', 'L'], descRu: 'Антрацитовая шерсть, высокая посадка, чистая линия силуэта.', descEn: 'Anthracite wool, high rise, clean silhouette line.' },
  { id: 'so-shirt', storeId: 'sauvage-outlet', brand: 'Giorgio Armani', nameRu: 'Шёлковая рубашка свободного кроя', nameEn: 'Relaxed silk shirt', category: 'Одежда', price: 175000, sizes: ['S', 'M', 'L', 'XL'], descRu: 'Серо-бежевый шёлк, скользящая драпировка, перламутровые пуговицы.', descEn: 'Grey-beige silk, fluid drape, mother-of-pearl buttons.' },
  { id: 'so-coat', storeId: 'sauvage-outlet', brand: 'The Row', nameRu: 'Пальто из верблюжьей шерсти', nameEn: 'Camel hair coat', category: 'Верхняя одежда', price: 590000, sizes: ['S', 'M', 'L'], descRu: 'Верблюжья шерсть, скрытая застёжка, силуэт кокон.', descEn: 'Pure camel hair, concealed closure, cocoon silhouette.' },
  // real vintage positions from the SAUVAGE VINTAGE Telegram channel (prices at −50%)
  { id: 'so-tf-boots', storeId: 'sauvage-outlet', brand: 'Tom Ford', nameRu: 'Сапоги Tom Ford', nameEn: 'Tom Ford boots', category: 'Обувь', price: 561000, sizes: ['38', '39', '40'], descRu: 'Винтажная пара из архива бутика, состояние люкс. Цена со скидкой 50%.', descEn: 'Vintage pair from the boutique archive, pristine condition. Price includes the 50% off.' },
  { id: 'so-tf-ankle', storeId: 'sauvage-outlet', brand: 'Tom Ford', nameRu: 'Ботинки Tom Ford', nameEn: 'Tom Ford ankle boots', category: 'Обувь', price: 676500, sizes: ['39', '40', '41'], descRu: 'Винтаж, чёрная кожа, литая фурнитура. Цена со скидкой 50%.', descEn: 'Vintage, black leather, cast hardware. Price includes the 50% off.' },
  { id: 'so-ysl-boots', storeId: 'sauvage-outlet', brand: 'Yves Saint Laurent', nameRu: 'Сапоги Yves Saint Laurent', nameEn: 'Yves Saint Laurent boots', category: 'Обувь', price: 307500, sizes: ['37', '38', '39'], descRu: 'Винтажная пара из архива бутика. Цена со скидкой 50%.', descEn: 'Vintage pair from the boutique archive. Price includes the 50% off.' },

  { id: 'in-skirt', storeId: 'intellect', brand: 'Jacquemus', nameRu: 'Юбка-миди из фактурного хлопка', nameEn: 'Textured cotton midi skirt', category: 'Одежда', price: 148000, sizes: ['XS', 'S', 'M'], descRu: 'Плотный хлопок, коническая форма, скрытая молния сбоку.', descEn: 'Dense cotton, conical shape, hidden side zip.' },
  { id: 'in-sweater', storeId: 'intellect', brand: 'Ami Paris', nameRu: 'Свитер с вышитым сердцем', nameEn: 'Embroidered heart sweater', category: 'Одежда', price: 132000, sizes: ['S', 'M', 'L'], descRu: 'Тёмно-синяя шерсть, фирменная вышивка, округлый ворот.', descEn: 'Navy wool, signature embroidery, round neck.' },
  { id: 'in-coat', storeId: 'intellect', brand: 'Studio Nicholson', nameRu: 'Пальто-халат из шерсти', nameEn: 'Wool robe coat', category: 'Верхняя одежда', price: 356000, sizes: ['S', 'M', 'L'], descRu: 'Серая шерсть, запах на поясе, архитектурный силуэт без подкладки.', descEn: 'Grey wool, belted wrap, architectural unlined silhouette.' },
  { id: 'in-shirt', storeId: 'intellect', brand: 'Ralph Lauren', nameRu: 'Оксфордская рубашка в полоску', nameEn: 'Striped oxford shirt', category: 'Одежда', price: 118000, sizes: ['S', 'M', 'L', 'XL'], descRu: 'Плотный хлопок оксфорд, классический воротник на пуговицах.', descEn: 'Dense oxford cotton, classic button-down collar.' },
  { id: 'in-jeans', storeId: 'intellect', brand: 'Khaite', nameRu: 'Джинсы прямого кроя', nameEn: 'Straight-leg jeans', category: 'Одежда', price: 245000, sizes: ['26', '27', '28', '29'], descRu: 'Выбеленный деним, прямая штанина, высокая посадка.', descEn: 'Washed denim, straight leg, high rise.' },
  { id: 'in-bag', storeId: 'intellect', brand: 'Jacquemus', nameRu: 'Сумка Le Chiquito', nameEn: 'Le Chiquito bag', category: 'Сумки', price: 189000, sizes: ['One size'], descRu: 'Микро-силуэт из зернистой кожи, съёмный длинный ремень.', descEn: 'Micro silhouette in grained leather, detachable long strap.' },

  { id: 'ga-clutch', storeId: 'galerie-185', brand: 'Tom Ford', nameRu: 'Клатч из кожи кроко', nameEn: 'Croc-effect leather clutch', category: 'Сумки', price: 465000, sizes: ['One size'], descRu: 'Тиснение под крокодила, янтарный оттенок, латунная фурнитура-буква Т.', descEn: 'Crocodile-embossed leather, amber tone, brass T hardware.' },
  { id: 'ga-sandals', storeId: 'galerie-185', brand: 'Amina Muaddi', nameRu: 'Босоножки Begum', nameEn: 'Begum sandals', category: 'Обувь', price: 298000, sizes: ['36', '37', '38', '39'], descRu: 'Серебристая кожа, фирменный каблук-бабочка.', descEn: 'Silver leather, the signature butterfly heel.' },
  { id: 'ga-earrings', storeId: 'galerie-185', brand: 'Balenciaga', nameRu: 'Серьги-цепь оверсайз', nameEn: 'Oversized chain earrings', category: 'Украшения', price: 76000, sizes: ['One size'], descRu: 'Состаренное серебро, массивное звено, английский замок.', descEn: 'Aged silver, massive links, lever-back closure.' },
  { id: 'ga-heels', storeId: 'galerie-185', brand: 'Giuseppe Zanotti', nameRu: 'Туфли на шпильке с пряжкой', nameEn: 'Buckled stiletto pumps', category: 'Обувь', price: 254000, sizes: ['36', '37', '38'], descRu: 'Чёрный лак, металлическая пряжка, тонкий каблук 100 мм.', descEn: 'Black patent leather, metal buckle, slim 100 mm heel.' },
  { id: 'ga-necklace', storeId: 'galerie-185', brand: 'Alexander McQueen', nameRu: 'Колье с шипами', nameEn: 'Spike necklace', category: 'Украшения', price: 185000, sizes: ['One size'], descRu: 'Состаренное серебро, фирменный мотив шипов на плотной цепи.', descEn: 'Aged silver, the house spike motif on a dense chain.' },
  { id: 'ga-ring', storeId: 'galerie-185', brand: 'Tom Ford', nameRu: 'Кольцо-печатка с ониксом', nameEn: 'Onyx signet ring', category: 'Украшения', price: 112000, sizes: ['16', '17', '18'], descRu: 'Полированное серебро, чёрный оникс, гравировка на заказ.', descEn: 'Polished silver, black onyx, engraving on request.' },
]

const storesById = Object.fromEntries(stores.map((s) => [s.id, s]))

export function formatTenge(n) {
  return n.toLocaleString('ru-RU') + ' ₸'
}

export const products = rawProducts.map((p) => ({
  ...p,
  storeName: storesById[p.storeId].name,
  storeAccent: storesById[p.storeId].accent,
  priceLabel: formatTenge(p.price),
}))

export function getStore(id) {
  return storesById[id]
}

export function instagramUrl(handle) {
  return 'https://instagram.com/' + handle.replace(/^@/, '')
}

export const CATEGORIES = ['Одежда', 'Верхняя одежда', 'Обувь', 'Сумки', 'Украшения', 'Аксессуары']

export const CATEGORY_EN = {
  'Одежда': 'Clothing',
  'Верхняя одежда': 'Outerwear',
  'Обувь': 'Shoes',
  'Сумки': 'Bags',
  'Украшения': 'Jewellery',
  'Аксессуары': 'Accessories',
}

export function categoryLabel(category, lang) {
  return lang === 'en' ? CATEGORY_EN[category] || category : category
}

export const PRICE_RANGES = {
  under: (p) => p.price < 200000,
  mid: (p) => p.price >= 200000 && p.price <= 400000,
  over: (p) => p.price > 400000,
}

export function applyFilters(items, { store = 'all', category = 'all', price = 'all', sort = 'new' } = {}) {
  const out = items.filter(
    (p) =>
      (store === 'all' || p.storeId === store) &&
      (category === 'all' || p.category === category) &&
      (price === 'all' || PRICE_RANGES[price](p)),
  )
  if (sort === 'asc') out.sort((a, b) => a.price - b.price)
  if (sort === 'desc') out.sort((a, b) => b.price - a.price)
  return out
}
