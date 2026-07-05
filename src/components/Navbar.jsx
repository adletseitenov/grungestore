import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import LangToggle from './LangToggle.jsx'
import { navLink } from '../ui.js'

function Logo({ small }) {
  return (
    <Link
      to="/"
      className={'font-display italic text-cream ' + (small ? 'text-xl' : 'text-[26px]')}
    >
      Scene
    </Link>
  )
}

// variant="main": logo · Stores/Catalog/Journal · lang toggle (+ hamburger on mobile)
// variant="back": logo · back link + lang toggle (store & product pages)
export default function Navbar({ variant = 'main', backTo = '/', backLabel = '← All stores' }) {
  const [open, setOpen] = useState(false)

  if (variant === 'back') {
    return (
      <header className="flex items-center justify-between border-b border-hairline px-5 py-[18px] md:px-16 md:py-7">
        <Logo />
        <div className="flex items-center gap-6">
          <Link to={backTo} className={navLink + ' text-cream-mute hover:text-cream'}>
            {backLabel}
          </Link>
          <LangToggle className="hidden md:flex" />
        </div>
      </header>
    )
  }

  const links = (
    <>
      <NavLink
        to="/"
        onClick={() => setOpen(false)}
        className={({ isActive }) =>
          navLink + (isActive ? ' text-cream border-b border-brass' : ' text-cream-soft hover:text-cream')
        }
        end
      >
        Stores
      </NavLink>
      <NavLink
        to="/catalog"
        onClick={() => setOpen(false)}
        className={({ isActive }) =>
          navLink + (isActive ? ' text-cream border-b border-brass' : ' text-cream-soft hover:text-cream')
        }
      >
        Catalog
      </NavLink>
      <span className={navLink + ' cursor-default text-cream-soft/50'} title="Coming soon">
        Journal
      </span>
    </>
  )

  return (
    <header className="border-b border-hairline">
      <div className="flex items-center justify-between px-5 py-[18px] md:px-16 md:py-7">
        <Logo />
        <nav className="hidden items-center gap-10 md:flex">{links}</nav>
        <div className="flex items-center gap-5">
          <LangToggle />
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="flex w-[18px] cursor-pointer flex-col gap-1 md:hidden"
          >
            <span className="h-px bg-cream" />
            <span className="h-px bg-cream" />
            <span className="h-px bg-cream" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-5 border-t border-hairline px-5 py-6 md:hidden">
          {links}
        </nav>
      )}
    </header>
  )
}
