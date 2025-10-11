import { FilterProvder } from "@/providers/FilterProvider";
import styles from "./page.module.css";
import AuditEventRootComponent from "@/components/AuditEventRootComponent";
export const dynamic = "force-dynamic";  // disables prerendering

export default async function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Event Logs</h2>
        <div className={styles.ctas}>
           <FilterProvder>
              <AuditEventRootComponent />
           </FilterProvder>
           
        </div>
      </main>
    </div>
  );
}
