import { useEffect } from 'react'

// Setzt den Titel im Browser-Tab.
export function useTitle(titel) {
  useEffect(() => {
    document.title = titel ? `${titel} — Rüegg's Familienbörse` : "Rüegg's Familienbörse, Gommiswald"
  }, [titel])
}
