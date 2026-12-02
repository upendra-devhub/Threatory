import React from "react";
import { cn } from "@/lib/utils";

export interface HistoryPaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (newPage: number) => void;
}

export function HistoryPagination({
  page,
  limit,
  total,
  onPageChange,
}: HistoryPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  // Generate page numbers array (e.g. [1, 2, 3])
  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-2 pt-1 text-xs text-muted-foreground">
      <div>
        Showing <span className="font-medium text-foreground">{startItem}–{endItem}</span> of{" "}
        <span className="font-medium text-foreground">{total}</span> reports
      </div>

      <div className="flex items-center gap-1.5 self-end sm:self-auto">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="analyzer-field cursor-pointer rounded-[8px] px-3 py-1.5 text-xs font-medium text-lab transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {pages.map((p) => {
          const isActive = p === page;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={cn(
                "cursor-pointer rounded-[8px] px-3 py-1.5 text-xs transition-colors",
                isActive
                  ? "url-submit-btn font-semibold text-white"
                  : "analyzer-field font-medium text-lab hover:text-ink"
              )}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="analyzer-field cursor-pointer rounded-[8px] px-3 py-1.5 text-xs font-medium text-lab transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
