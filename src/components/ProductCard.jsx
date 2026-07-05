import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import Placeholder from './Placeholder.jsx'

const SIZES = {
  catalog: { tag: true, name: 'text-xs md:text-sm', price: 'text-[11px] md:text-[13px]' },
  store: { tag: false, name: 'text-[11px] md:text-[13px]', price: 'text-[10px] md:text-xs' },
  related: { tag: false, name: 'text-[10px] md:text-xs', price: 'text-[10px] md:text-[11px]' },
}

export default function ProductCard({ product, variant = 'catalog' }) {
  const { field } = useLang()
  const s = SIZES[variant]
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <Placeholder
        accent={product.storeAccent}
        angle={160}
        className="mb-2.5 aspect-4/5 transition-opacity duration-500 group-hover:opacity-85 md:mb-3.5"
      />
      {s.tag && (
        <div className="mb-1 text-[9px] uppercase tracking-[0.1em] text-brass md:mb-1.5 md:text-[10px]">
          {product.storeName}
        </div>
      )}
      <div className={'mb-1 text-cream ' + s.name}>{field(product, 'name')}</div>
      <div className={'text-cream-mute ' + s.price}>{product.priceLabel}</div>
    </Link>
  )
}
