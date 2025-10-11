'use client'

import { Filter } from "@/common/AuditEvent"
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react"

type FilterCtx = {
    filters: Filter[],
    setFilters: Dispatch<SetStateAction<Filter[]>>
}
const FilterContext = createContext<FilterCtx | null>(null)

export const FilterProvder = ({children}:{children:ReactNode}) => {
    const [filters, setFilters] = useState<Filter[]>([])
    
    return (
        <FilterContext.Provider value={{filters, setFilters}}>
            {children}
        </FilterContext.Provider>
    )

}

export const useFilters = () => {
    const ctx = useContext(FilterContext)
    if (!ctx) throw new Error('useFilters must be used inside FilterProvider')
    return ctx
}