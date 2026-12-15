"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../../components/ui/pagination";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const getVisiblePages = (current: number, total: number) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("...");

  pages.push(total);
  return pages;
};

const edgeClass =
  "rounded-xl border border-white/8 bg-[#1a1a1a] text-white/50 transition-all hover:bg-white/5 hover:text-white";

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <Pagination>
      <PaginationContent className="flex-wrap justify-center">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onPageChange(Math.max(currentPage - 1, 1));
            }}
            className={edgeClass}
          />
        </PaginationItem>

        {pages.map((page, i) => (
          <PaginationItem key={`${page}-${i}`}>
            {page === "..." ? (
              <PaginationEllipsis className="text-white/30" />
            ) : (
              <PaginationLink
                href="#"
                isActive={currentPage === page}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(page);
                }}
                className={`rounded-xl border transition-all ${
                  currentPage === page
                    ? "border-accent/30 bg-accent/10 font-semibold text-accent"
                    : "border-white/8 bg-[#1a1a1a] text-white/50 hover:bg-white/5 hover:text-white"
                }`}
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onPageChange(Math.min(currentPage + 1, totalPages));
            }}
            className={edgeClass}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
