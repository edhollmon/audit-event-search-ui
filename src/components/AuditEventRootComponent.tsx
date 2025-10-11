'use client'

import DynamicFilter from "@/components/DynamicFilter";
import AuditEventList from "@/components/AuditEventList";
import { useAuditEvents } from "@/hooks/useAuditEvents";
import { useFilters } from "@/providers/FilterProvider";

export default function AuditEventRootComponent(){
    const { filters } = useFilters()
    const { data: auditEvents = [], isFetching, error } = useAuditEvents(filters)

    if (error) return <p>Error loading events</p>
    if (isFetching && !auditEvents.length) return <p>Loading...</p>



    return (
        <>
           {auditEvents && (
                <>
                    <DynamicFilter   />
                    <AuditEventList auditEvents={auditEvents}/>
                </>
            )}
        </>
    )
}