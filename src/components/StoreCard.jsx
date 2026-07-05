import { Link } from 'react-router-dom'
import Placeholder from './Placeholder.jsx'

export default function StoreCard({ store }) {
  return (
    <Link to={`/store/${store.id}`} className="group relative block h-[220px] overflow-hidden md:h-[420px]">
      <Placeholder
        accent={store.accent}
        angle={165}
        to="#14100F"
        className="h-full transition-opacity duration-500 group-hover:opacity-85"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 45%)' }}
      />
      <div className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6">
        <div className="font-display text-[22px] italic text-cream-hi md:text-[32px]">{store.name}</div>
        <div className="mt-1 text-[11px] text-cream-dim md:mt-1.5 md:text-[13px]">{store.tagline}</div>
      </div>
    </Link>
  )
}
