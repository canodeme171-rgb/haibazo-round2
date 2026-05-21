import React from "react";
import { Pencil, Trash2 } from "lucide-react";
 
export default function DataTable({ columns, rows, onEdit, onDelete, startIndex = 0 }) {
  return (
    <div className="table-panel">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>{column.key === "no" ? startIndex + index + 1 : row[column.key]}</td>
              ))}
              <td className="actions">
                <button onClick={() => onEdit(row)} title="Update">
                  <Pencil size={16} />
                </button>
                <button onClick={() => onDelete(row)} title="Delete">
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td className="empty-state" colSpan={columns.length + 1}>
                No records yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
