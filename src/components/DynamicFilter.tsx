'use client'

import { useState } from "react"

type FilterResult = {
    field: string,
    operator: string,
    val: string
}

export default function DynamicFilter(){
    const [filterValues, setFilterValues] = useState<FilterResult[]>([])

    function handleSubmit(formData: FormData) {
        const filterResult: FilterResult = {
            field: formData.get("field")?.toString() ?? "",
            operator: formData.get("operator")?.toString() ?? "",
            val: formData.get("val")?.toString() ?? "",
        }
        console.log("Submitting:", filterResult)
        setFilterValues((prev: FilterResult[]) => [...prev, filterResult])
    }

    return (
        <>
            {filterValues && (
                <>
                    <ul>
                        {filterValues.map( (filter: FilterResult, i: number) => {
                        return (
                            <li key={i}>{filter.field} {filter.operator} {filter.val}</li>
                        )
                        })}
                    </ul>
                </>
            )}
            <form action={handleSubmit}>  
                <select name="field">
                    <option>UserId</option>
                    <option>TenantId</option>
                    <option>Type</option>
                    <option>Action</option>
                    <option>Permitted</option>
                </select>
                <select name="operator">
                    <option>=</option>
                    <option>!=</option>
                    <option>contains</option>
                    <option>doesn't contain</option>
                </select>
                <input type="text" name="val"/>
                <button> GO </button>
            </form>
        </>
        
    )

}