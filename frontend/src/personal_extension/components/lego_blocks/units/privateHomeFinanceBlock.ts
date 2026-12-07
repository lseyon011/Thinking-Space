import { lazy, type ComponentType } from 'react'

// The Home Finance tab lives in the same private folder as Real Estate
// (personal_extension/realestate), which is not part of the public repo.
// When the folder is present the tab is shown; when it is missing, this glob
// matches nothing and the tab is simply left out.
const HOME_FINANCE_MODULES = import.meta.glob<{ default: ComponentType }>('../../../realestate/homeFinance.tsx')
const loadHomeFinance = Object.values(HOME_FINANCE_MODULES)[0]

export const HOME_FINANCE_TAB_AVAILABLE = Boolean(loadHomeFinance)
export const PrivateHomeFinanceBlock = loadHomeFinance ? lazy(loadHomeFinance) : null
