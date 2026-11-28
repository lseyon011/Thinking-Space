import { lazy, type ComponentType } from 'react'

// The Renovation tab lives in the same private folder as Real Estate
// (personal_extension/realestate), which is not part of the public repo.
// When the folder is present the tab is shown; when it is missing, this glob
// matches nothing and the tab is simply left out.
const RENOVATION_MODULES = import.meta.glob<{ default: ComponentType }>('../../../realestate/renovation.tsx')
const loadRenovation = Object.values(RENOVATION_MODULES)[0]

export const RENOVATION_TAB_AVAILABLE = Boolean(loadRenovation)
export const PrivateRenovationBlock = loadRenovation ? lazy(loadRenovation) : null
