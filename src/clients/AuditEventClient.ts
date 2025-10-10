import { AuditEvent } from "@/common/AuditEvent";

const apiEndpoint = `${process.env.NEXT_PUBLIC_AUDIT_EVENT_API ?? "http://localhost:65332"}`;

export async function fetchAuditEvents() : Promise<AuditEvent[]> {
    const response = await fetch(`${apiEndpoint}/audit-event`);

    if(!response.ok){
        throw new Error("Something went wrong fetching Notes.");
    }

    const responseJSON =  await response.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return responseJSON.map((auditEvent: any) => {
    return {
       userId: auditEvent?._source?.userId,
      tenantId: auditEvent?._source?.tenantId,
      action: auditEvent?._source?.action,
      eventType: auditEvent?._source?.eventType,
      permitted: auditEvent?._source?.permitted,
      recievedTimestamp: new Date(auditEvent?._source?.recievedTimestamp),
    }
  });
}