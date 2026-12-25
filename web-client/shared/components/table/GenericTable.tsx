"use client";

import { ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";

import type { GenericTableProps } from "@/shared/types/table.types";

export default function GenericTable<T extends { id: string }>({
  columns,
  data,
  onEdit,
  onDelete,
  pagination,
}: GenericTableProps<T>) {
  const safeData = Array.isArray(data) ? data : [];

  const hasActions = Boolean(onEdit || onDelete);
  const hasPagination = (pagination?.totalPages ?? 0) > 1;

  const startItem =
    safeData.length === 0
      ? 0
      : (pagination
          ? (pagination.currentPage - 1) * pagination.pageSize
          : 0) + 1;

  const endItem =
    safeData.length === 0 ? 0 : startItem + safeData.length - 1;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 ${column.className ?? ""}`}
                >
                  {column.label}
                </th>
              ))}

              {hasActions && (
                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {safeData.length > 0 ? (
              safeData.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-gray-50/70"
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      className={`px-5 py-4 text-sm text-gray-700 ${column.className ?? ""}`}
                    >
                      {column.render
                        ? column.render(row[column.key], row)
                        : String(row[column.key] ?? "—")}
                    </td>
                  ))}

                  {hasActions && (
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(row)}
                            aria-label="Edit"
                            title="Edit"
                            className="rounded-lg bg-violet-50 p-2 text-violet-600 transition-colors hover:bg-violet-100 hover:text-violet-800"
                          >
                            <Pencil size={18} strokeWidth={2.5} />
                          </button>
                        )}

                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(row)}
                            aria-label="Delete"
                            title="Delete"
                            className="rounded-lg bg-red-50 p-2 text-red-600 transition-colors hover:bg-red-100 hover:text-red-800"
                          >
                            <Trash2 size={18} strokeWidth={2.5} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (hasActions ? 1 : 0)}
                  className="px-5 py-12 text-center text-sm text-gray-500"
                >
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-medium text-gray-700">
            {startItem}-{endItem}
          </span>{" "}
          of{" "}
          <span className="font-medium text-gray-700">
            {pagination?.totalItems ?? safeData.length}
          </span>{" "}
          results
        </p>

        {hasPagination && pagination && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                pagination.onPageChange(pagination.currentPage - 1)
              }
              disabled={pagination.currentPage <= 1}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="min-w-20 text-center text-sm text-gray-600">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                pagination.onPageChange(pagination.currentPage + 1)
              }
              disabled={pagination.currentPage >= pagination.totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
