import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ar from './locales/ar.json'

export const STORAGE_LANG = 'smes-lang'

function applyDomLang(lng: string) {
  const isRtl = lng === 'ar'
  document.documentElement.lang = lng
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
}

i18n.on('languageChanged', (lng) => {
  applyDomLang(lng)
})

export async function initI18n() {
  const saved = localStorage.getItem(STORAGE_LANG) as 'en' | 'ar' | null
  const lng =
    saved && (saved === 'en' || saved === 'ar') ? saved : (i18n.language as 'en' | 'ar')
  applyDomLang(lng || 'en')

  await i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: lng || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  })

  applyDomLang(i18n.language)
}
