import { AuditEvent, Filter } from "@/common/AuditEvent";

const apiEndpoint = `${process.env.NEXT_PUBLIC_AUDIT_EVENT_API ?? "http://localhost:65332"}`;

export async function fetchAuditEvents(filters: Filter[] = []) : Promise<AuditEvent[]> {
    const response = await fetch(`${apiEndpoint}/audit-event`);

    if(!response.ok){
        throw new Error("Something went wrong fetching Notes.");
    }

    const responseJSON =  await response.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const auditEvents =  responseJSON.map((auditEvent: any) => {
      return {
        userId: auditEvent?._source?.userId,
        tenantId: auditEvent?._source?.tenantId,
        action: auditEvent?._source?.action,
        eventType: auditEvent?._source?.eventType,
        permitted: auditEvent?._source?.permitted,
        recievedTimestamp: new Date(auditEvent?._source?.recievedTimestamp),
      }
    });

    let filteredAuditEvents = auditEvents
    
    for (const filter of filters) {
        filteredAuditEvents = filteredAuditEvents.filter((event: AuditEvent) => {
            const fieldValue = event[filter.field];
            const targetVal = filter.val;

            switch (filter.operator) {
                case "=":
                    return String(fieldValue) === targetVal;
                case "!=":
                    return String(fieldValue) !== targetVal;
                case "contains":
                    return String(fieldValue).includes(targetVal);
                case "doesn't contain":
                    return !String(fieldValue).includes(targetVal);
                default:
                    return true;
            }
        });
    }


  return filteredAuditEvents;
}