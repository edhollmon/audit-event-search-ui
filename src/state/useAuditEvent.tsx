import { fetchAuditEvents } from "@/clients/AuditEventClient";
import { AuditEvent } from "@/common/AuditEvent"
import { useEffect, useState } from "react"

export default function useAuditEvent() {
    const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
    const [errors, setErrors] = useState<string>("");
    const [isFetching, setIsFetching] = useState<boolean>(false);

    useEffect(() => {
        async function loadAuditEvents() {
            setIsFetching(true);

            try {
                const events = await fetchAuditEvents();
                setAuditEvents(events)
            } catch(error){
                const errorMessage = (error as Error).message ?? "There was an error";
                console.log(errorMessage);
                setErrors(errorMessage);
            }
            setIsFetching(false)
        }
        loadAuditEvents();
    },[setAuditEvents])

    return {auditEvents, setAuditEvents, isFetching, errors};
}