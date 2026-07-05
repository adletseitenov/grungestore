import { useLang } from '../i18n.jsx'

export default function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  const item = (code) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      className={
        'cursor-pointer uppercase tracking-[0.1em] transition-colors duration-300 border-b ' +
        (lang === code
          ? 'text-cream border-brass'
          : 'text-cream-mute border-transparent hover:text-cream')
      }
    >
      {code.toUpperCase()}
    </button>
  )
  return (
    <div className={'flex items-center gap-2.5 text-[11px] ' + className}>
      {item('ru')}
      {item('en')}
    </div>
  )
}
