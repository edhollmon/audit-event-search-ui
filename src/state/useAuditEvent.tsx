// import { fetchAuditEvents } from "@/clients/AuditEventClient";
// import { AuditEvent, Filter } from "@/common/AuditEvent"
// import { useEffect, useState } from "react"

// export default function useAuditEvent() {
//     const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
//     const [errors, setErrors] = useState<string>("");
//     const [isFetching, setIsFetching] = useState<boolean>(false);

//     useEffect(() => {
//         getAuditEvents();
//     },[setAuditEvents])

//     const getAuditEvents = async () => {
//         setIsFetching(true);

//         try {
//             const events = await fetchAuditEvents();
//             setAuditEvents(events)
//         } catch(error){
//             const errorMessage = (error as Error).message ?? "There was an error";
//             console.log(errorMessage);
//             setErrors(errorMessage);
//         }
//         setIsFetching(false)
//     }

//     const filterAuditEvents = async (filters: Filter[]) => {
//         let filtered = await fetchAuditEvents();
//         for (const filter of filters) {
//             filtered = filtered.filter((event: AuditEvent) => {
//                 const fieldValue = event[filter.field];
//                 const targetVal = filter.val;

//                 switch (filter.operator) {
//                     case "=":
//                         return String(fieldValue) === targetVal;
//                     case "!=":
//                         return String(fieldValue) !== targetVal;
//                     case "contains":
//                         return String(fieldValue).includes(targetVal);
//                     case "doesn't contain":
//                         return !String(fieldValue).includes(targetVal);
//                     default:
//                         return true;
//                 }
//             });
//         }
//         if (setAuditEvents) {
//             setAuditEvents(filtered);
//         }
//     }

//     return {auditEvents, setAuditEvents, getAuditEvents, filterAuditEvents, isFetching, errors};
// }