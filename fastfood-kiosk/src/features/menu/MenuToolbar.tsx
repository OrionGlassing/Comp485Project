import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Languages, Search } from 'lucide-react'
import s from './menu.module.css'

// Preview only: neither search nor language switching is implemented
const languages = ['English', 'Español', 'Français', '日本語', 'Italiano', 'Deutsch', '中文', '한국어']

export default function MenuToolbar() {
  const [open, setOpen] = useState(false)
  const [language, setLanguage] = useState('English')

  return (
    <div className={s.toolbar}>
      <div className={s.langWrap}>
        {open && <div className={s.langDismiss} onPointerDown={() => setOpen(false)} />}
        <AnimatePresence>
          {open && (
            <motion.div
              className={s.langMenu}
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ type: 'spring', duration: 0.3, bounce: 0.25 }}
            >
              <div className={s.langList}>
                {languages.map((l) => (
                  <button
                    key={l}
                    className={`${s.langOption} ${l === language ? s.langOptionActive : ''}`}
                    onClick={() => { setLanguage(l); setOpen(false) }}
                  >
                    {l}
                    {l === language && <Check size={22} />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button className={s.langButton} aria-label="Change language" onClick={() => setOpen(!open)}>
          <Languages size={30} />
        </button>
      </div>

      <div className={s.search}>
        <Search size={26} />
        <span>Search for an item...</span>
      </div>
    </div>
  )
}
