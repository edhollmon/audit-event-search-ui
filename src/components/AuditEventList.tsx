import { AuditEvent } from "@/common/AuditEvent";
import AuditEventContext from "@/state/AuditEventContext";
import { useContext } from "react";

type AuditEventListProps = {}

export default function AuditEventList({}: AuditEventListProps) {
    const {auditEvents} = useContext(AuditEventContext)

    return (
        <>
            {auditEvents.length > 0 && (
                <table cellPadding="6" style={{ borderCollapse: "collapse", width: "100%" }}>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Tenant</th>
                            <th>Type</th>
                            <th>Action</th>
                            <th>Permitted</th>
                            <th>Recieved Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            auditEvents.map((event: AuditEvent, index) => (
                                <tr key={index}>
                                    <td>{event.userId}</td>
                                    <td>{event.tenantId}</td>
                                    <td>{event.eventType}</td>
                                    <td>{event.action}</td>
                                    <td>{event.permitted ? "✔️" : "❌"}</td>
                                    <td>{event.recievedTimestamp.toLocaleString()}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            )}
        </>
    );

}