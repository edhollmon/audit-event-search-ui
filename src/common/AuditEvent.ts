export type AuditEvent = {
    userId: number,
    tenantId: number,
    action: string,
    eventType: string,
    permitted: boolean,
    recievedTimestamp: Date,
}

export type AuditEventFieldNames = keyof AuditEvent;

export type FilterResult = {
  field: AuditEventFieldNames;
  operator: string;
  val: string;
};