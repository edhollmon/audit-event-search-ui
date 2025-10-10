"use client";

import { fetchAuditEvents } from "@/clients/AuditEventClient";
import { AuditEvent } from "@/common/AuditEvent";
import useAuditEvent from "@/state/useAuditEvent";
import { Dispatch, SetStateAction, useState } from "react";

type AuditEventFieldNames = keyof AuditEvent;

type FilterResult = {
  field: AuditEventFieldNames;
  operator: string;
  val: string;
};

type DynamicFilterProps = {
  auditEvents: AuditEvent[];
  setAuditEvents: Dispatch<SetStateAction<AuditEvent[]>>;
};

export default function DynamicFilter({
  auditEvents,
  setAuditEvents,
}: DynamicFilterProps) {
  const [filterValues, setFilterValues] = useState<FilterResult[]>([]);

  function handleSubmit(formData: FormData) {
    const field = formData.get("field")?.toString() as AuditEventFieldNames;
    const operator = formData.get("operator")?.toString() ?? "";
    const val = formData.get("val")?.toString() ?? "";

    const filterResult: FilterResult = { field, operator, val };
    setFilterValues((prev) => [...prev, filterResult]);
  }

  async function handleFilter() {
    let filtered = await fetchAuditEvents();
    for (const filter of filterValues) {
      filtered = filtered.filter((event) => {
        const fieldValue = event[filter.field];
        const targetVal = filter.val;

        switch (filter.operator) {
          case "=":
            return String(fieldValue) === targetVal;
          case "!=":
            return String(fieldValue) !== targetVal;
          case "contains":
            return String(fieldValue).includes(targetVal);
          case "doesn't contain":
            return !String(fieldValue).includes(targetVal);
          default:
            return true;
        }
      });
    }
    setAuditEvents(filtered);
  }

  return (
    <>
      {filterValues.length > 0 && (
        <ul>
          {filterValues.map((filter, i) => (
            <li key={i}>
              {filter.field} {filter.operator} {filter.val}{" "}
              <button
                type="button"
                onClick={() =>
                  setFilterValues((prev) =>
                    prev.filter(
                      (f) => JSON.stringify(f) !== JSON.stringify(filter)
                    )
                  )
                }
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <button type="button" onClick={handleFilter}>
        Search
      </button>

      <form action={handleSubmit}>
        <select name="field">
          <option value="userId">UserId</option>
          <option value="tenantId">TenantId</option>
          <option value="eventType">Type</option>
          <option value="action">Action</option>
          <option value="permitted">Permitted</option>
        </select>

        <select name="operator">
          <option>=</option>
          <option>!=</option>
          <option>contains</option>
          <option>doesn't contain</option>
        </select>

        <input type="text" name="val" />
        <button type="submit">Add</button>
      </form>
    </>
  );
}
