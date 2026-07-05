import { useLang } from '../i18n.jsx'
import { stores, instagramUrl } from '../data.js'
import LangToggle from './LangToggle.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="mt-auto flex flex-col gap-2.5 border-t border-hairline px-5 py-7 text-[11px] text-cream-mute md:flex-row md:items-center md:justify-between md:px-16 md:py-14 md:text-xs">
      <span>{t('footerCity')}</span>
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {stores.map((s) => (
          <a
            key={s.id}
            href={instagramUrl(s.instagram)}
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-300 hover:text-cream"
          >
            {s.instagram}
          </a>
        ))}
      </div>
      <LangToggle className="hidden md:flex" />
    </footer>
  )
}
