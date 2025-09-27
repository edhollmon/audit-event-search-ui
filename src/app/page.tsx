import styles from "./page.module.css";

export const dynamic = "force-dynamic";  // disables prerendering

export default async function Home() {

  const getAuditEvents = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_AUDIT_EVENT_API ?? "http://localhost:65332/audit-event"}/audit-event`);

    if(!response.ok){
        throw new Error("Something went wrong fetching Notes.");
    }

    const responseJSON =  await response.json();
    console.log(responseJSON)
    return responseJSON;
  }

  const auditEvents = await getAuditEvents()
  

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Event Logs</h2>
        <div className={styles.ctas}>
          <ul>
            {auditEvents && (
              <table cellPadding="6" style={{ borderCollapse: "collapse", width: "100%" }}>
                    <thead>
                      <tr>
                        {/* <th>_id</th> */}
                        <th>userId</th>
                        <th>tenantId</th>
                        <th>eventType</th>
                        <th>action</th>
                        <th>permitted</th>
                        <th>recievedTimestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                    
                    {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    auditEvents.map((event:any) => (
                      <tr key={event._id}>
                        {/* <td>{event._id}</td> */}
                        <td>{event._source.userId}</td>
                        <td>{event._source.tenantId}</td>
                        <td>{event._source.eventType}</td>
                        <td>{event._source.action}</td>
                        <td>{event._source.permitted ? "✔️" : "❌"}</td>
                        <td>{new Date(event._source.recievedTimestamp).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
              </table>
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}
