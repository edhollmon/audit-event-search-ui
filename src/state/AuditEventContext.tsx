import { AuditEvent } from "@/common/AuditEvent";
import { createContext, Dispatch, SetStateAction } from "react";

export type AuditEventCtx = {
    auditEvents: AuditEvent[],
    setAuditEvents?: (auditEvents: AuditEvent[]) => void,
    getAuditEvents?: () => Promise<void>
}

const AuditEventContext = createContext<AuditEventCtx>({
    auditEvents:[],
}) 

export default AuditEventContext;