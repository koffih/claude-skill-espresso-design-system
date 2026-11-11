import * as React from "react"

const MOBILE_BREAKPOINT = 768
const requete = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`

// Abonnement a la media query sans setState dans un effet (regle react-hooks/set-state-in-effect).
function sAbonner(rappel: () => void) {
  const mql = window.matchMedia(requete)
  mql.addEventListener("change", rappel)
  return () => mql.removeEventListener("change", rappel)
}

export function useIsMobile() {
  return React.useSyncExternalStore(
    sAbonner,
    () => window.matchMedia(requete).matches,
    () => false,
  )
}
