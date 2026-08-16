"use client"

import React from "react"
import { Search } from "lucide-react"
import { Button } from "./Button"
import { cn } from "@/lib/utils"

export interface Column<T> {
  key: string
  header: string
  accessor?: keyof T
  render?: (item: T) => React.ReactNode
  className?: string
  align?: "left" | "center" | "right"
}

export interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (item: T) => string
  loading?: boolean
  emptyText?: string
  search?: {
    value: string
    onChange: (value: string) => void
    placeholder?: string
  }
  pagination?: {
    page: number
    total: number
    limit: number
    onPageChange: (newPage: number) => void
  }
  className?: string
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  loading = false,
  emptyText = "No records found.",
  search,
  pagination,
  className,
}: DataTableProps<T>) {
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 0

  return (
    <div className={cn("space-y-4", className)}>
      {/* Search Header */}
      {search && (
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300 pointer-events-none"
              size={14}
            />
            <input
              type="text"
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              placeholder={search.placeholder || "Search..."}
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-navy-200 bg-white text-navy-600 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40 transition"
            />
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="rounded-xl border border-navy-100 overflow-hidden shadow-sm bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy-50 border-b border-navy-100">
                  {columns.map((col) => {
                    const alignClass =
                      col.align === "center"
                        ? "text-center"
                        : col.align === "right"
                        ? "text-right"
                        : "text-left"

                    return (
                      <th
                        key={col.key}
                        className={cn(
                          "px-4 py-3 text-xs font-semibold text-navy-500 uppercase tracking-wider",
                          alignClass,
                          col.className
                        )}
                      >
                        {col.header}
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-50">
                {data.map((item) => (
                  <tr
                    key={keyExtractor(item)}
                    className="hover:bg-navy-50/30 transition-colors"
                  >
                    {columns.map((col) => {
                      const alignClass =
                        col.align === "center"
                          ? "text-center"
                          : col.align === "right"
                          ? "text-right"
                          : "text-left"

                      let cellValue: React.ReactNode = null
                      if (col.render) {
                        cellValue = col.render(item)
                      } else if (col.accessor) {
                        cellValue = item[col.accessor] as unknown as React.ReactNode
                      }

                      return (
                        <td
                          key={col.key}
                          className={cn("px-4 py-3 text-sm text-navy-600", alignClass, col.className)}
                        >
                          {cellValue}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            {data.length === 0 && (
              <div className="py-12 text-center text-sm text-navy-400">
                {emptyText}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-2 pt-2">
          <span className="text-xs text-navy-400">
            Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} entries
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              disabled={pagination.page <= 1}
              onClick={() => pagination.onPageChange(pagination.page - 1)}
            >
              Previous
            </Button>
            <span className="text-xs font-medium text-navy-600 px-2">
              Page {pagination.page} of {totalPages}
            </span>
            <Button
              variant="ghost"
              size="sm"
              disabled={pagination.page >= totalPages}
              onClick={() => pagination.onPageChange(pagination.page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
