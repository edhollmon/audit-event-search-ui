'use client'

import useAuditEvent from "@/state/useAuditEvent"
import DynamicFilter from "@/components/DynamicFilter";
import AuditEventList from "@/components/AuditEventList";
import AuditEventContext, { AuditEventCtx } from "@/state/AuditEventContext";

export default function AuditEventRootComponent(){
    const {auditEvents, setAuditEvents, getAuditEvents, filterAuditEvents} = useAuditEvent();

    const ctx : AuditEventCtx = {
        auditEvents,
        getAuditEvents,
        setAuditEvents
    }
    return (
        <>
            <AuditEventContext value={ctx}>
                {auditEvents && (
                <>
                    <DynamicFilter onFilter={filterAuditEvents}  />
                    <AuditEventList />
                </>
            )}
            </AuditEventContext>
        </>
    )
}