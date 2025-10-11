import { AuditEvent } from '@/common/AuditEvent'

export default function AuditEventList({ auditEvents }: { auditEvents: AuditEvent[] }) {
  if (!auditEvents.length) return <p>No events found</p>

  return (
    <table cellPadding="6" style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th>User</th>
          <th>Tenant</th>
          <th>Type</th>
          <th>Action</th>
          <th>Permitted</th>
          <th>Received Time</th>
        </tr>
      </thead>
      <tbody>
        {auditEvents.map((e, i) => (
          <tr key={i}>
            <td>{e.userId}</td>
            <td>{e.tenantId}</td>
            <td>{e.eventType}</td>
            <td>{e.action}</td>
            <td>{e.permitted ? '✔️' : '❌'}</td>
            <td>{e.recievedTimestamp.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}