'use client'

import { AuditEvent, Filter } from '@/common/AuditEvent'
import { useFilters } from '@/providers/FilterProvider'
import { useState } from 'react'

export default function DynamicFilter() {
  const { filters, setFilters } = useFilters()
  const [temp, setTemp] = useState<Filter>({ field: 'userId', operator: '=', val: '' })

  function handleAdd() {
    if (!temp.field) return
    setFilters([...filters, temp])
    setTemp({ field: 'userId', operator: '=', val: '' })
  }

  function handleRemove(filter: Filter) {
    setFilters(filters.filter(f => JSON.stringify(f) !== JSON.stringify(filter)))
  }

  return (
    <div>
      <ul>
        {filters.map((f, i) => (
          <li key={i}>
            {f.field} {f.operator} {f.val}{' '}
            <button onClick={() => handleRemove(f)}>Remove</button>
          </li>
        ))}
      </ul>

      <select
        value={temp.field}
        onChange={e => setTemp({ ...temp, field: e.target.value as keyof AuditEvent })}
      >
        <option value="">Field</option>
        <option value="userId">UserId</option>
        <option value="tenantId">TenantId</option>
        <option value="eventType">Type</option>
        <option value="action">Action</option>
        <option value="permitted">Permitted</option>
      </select>

      <select
        value={temp.operator}
        onChange={e => setTemp({ ...temp, operator: e.target.value })}
      >
        <option value="=">=</option>
        <option value="!=">!=</option>
        <option value="contains">contains</option>
        <option value="not-contains">does not contain</option>
      </select>

      <input
        value={temp.val}
        onChange={e => setTemp({ ...temp, val: e.target.value })}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  )
}
