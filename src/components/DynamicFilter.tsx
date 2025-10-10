"use client";

import { AuditEventFieldNames, FilterResult } from "@/common/AuditEvent";
import { useContext, useState } from "react";

type DynamicFilterProps = {
    onFilter: (filters: FilterResult[]) => Promise<void>
};

export default function DynamicFilter({onFilter}: DynamicFilterProps) {
  const [filterValues, setFilterValues] = useState<FilterResult[]>([]);

  function handleSubmit(formData: FormData) {
    const field = formData.get("field")?.toString() as AuditEventFieldNames;
    const operator = formData.get("operator")?.toString() ?? "";
    const val = formData.get("val")?.toString() ?? "";

    const filterResult: FilterResult = { field, operator, val };
    setFilterValues((prev) => [...prev, filterResult]);
  }

  async function handleFilter() {
    onFilter(filterValues)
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
          <option>does not contain</option>
        </select>
        <input type="text" name="val" />
        <button type="submit">Add</button>
      </form>
    </>
  );
}
