import { fetchAuditEvents } from "@/clients/AuditEventClient"
import { AuditEvent, Filter } from "@/common/AuditEvent"
import { useQuery } from "@tanstack/react-query"

export function useAuditEvents(filters: Filter[] = []) {
  return useQuery<AuditEvent[]>({
    queryKey: ['audit-events', filters],
    queryFn: () => fetchAuditEvents(filters),
    staleTime: 30_000, // 30s cache
  })
}
