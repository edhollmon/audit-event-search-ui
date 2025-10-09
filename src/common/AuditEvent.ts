export type AuditEvent = {
    userId: number,
    tenantId: number,
    action: string,
    eventType: string,
    permitted: boolean,
    recievedTimestamp: Date,
}