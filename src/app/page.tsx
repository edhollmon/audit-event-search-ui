import AuditEventList from "@/components/AuditEventList";
import styles from "./page.module.css";
import {fetchAuditEvents} from "@/clients/AuditEventClient"
import DynamicFilter from "@/components/DynamicFilter";
export const dynamic = "force-dynamic";  // disables prerendering

export default async function Home() {

  const auditEvents = await fetchAuditEvents()  

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Event Logs</h2>
        <div className={styles.ctas}>
           {auditEvents && (
            <>
              <DynamicFilter />
              <AuditEventList auditEvents={auditEvents} />
            </>
            )}
        </div>
      </main>
    </div>
  );
}
