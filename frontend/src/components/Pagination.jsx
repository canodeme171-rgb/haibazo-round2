import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: Math.min(totalPages, 3) }, (_, index) => index + 1);
  const canGoBack = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  function goToPage(page) {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
  }

  function jumpForward() {
    goToPage(Math.min(currentPage + 3, totalPages));
  }

  return (
    <div className="pagination" aria-label="Pagination">
      <button disabled={!canGoBack} onClick={() => goToPage(currentPage - 1)} title="Previous page">
        <ChevronLeft size={16} />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          className={currentPage === page ? "active" : ""}
          onClick={() => goToPage(page)}
        >
          {page}
        </button>
      ))}
      {totalPages > 3 && (
        <button onClick={jumpForward} title="Jump forward">
          ...
        </button>
      )}
      <button disabled={!canGoNext} onClick={() => goToPage(currentPage + 1)} title="Next page">
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
