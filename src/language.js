import { createContext, useContext } from 'react'

export const LanguageContext = createContext('en')

// Returns the language and a function that picks the right text from { en, es }.
export function useText() {
  const lang = useContext(LanguageContext)
  return { lang, tx: (value) => (typeof value === 'string' ? value : value[lang]) }
}
