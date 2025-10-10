'use client'

import useAuditEvent from "@/state/useAuditEvent"
import DynamicFilter from "@/components/DynamicFilter";
import AuditEventList from "@/components/AuditEventList";


export default function AuditEventRootComponent(){
    const {auditEvents, setAuditEvents} = useAuditEvent();
    return (
        <>
            {auditEvents && (
            <>
                <DynamicFilter auditEvents={auditEvents} setAuditEvents={setAuditEvents} />
                <AuditEventList auditEvents={auditEvents} />
            </>
            )}
        </>
    )
}