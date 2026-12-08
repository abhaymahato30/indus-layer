
import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) {
    return null;
  }

  const pages = Array.from(
    { length: pageCount },
    (_, index) => index + 1
  );

  const buttonClass =
    "flex min-h-10 items-center justify-center gap-2 rounded-lg border border-black/15 px-3 py-2 text-sm font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Product pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-black/10 pt-8"
    >
      {/* Previous Page */}
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={buttonClass}
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Page Numbers */}
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          aria-label={`Go to page ${pageNumber}`}
          aria-current={pageNumber === page ? "page" : undefined}
          onClick={() => onPageChange(pageNumber)}
          className={`min-h-10 min-w-10 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
            pageNumber === page
              ? "border-black bg-black text-white"
              : "border-black/15 bg-white text-black hover:bg-gray-100"
          }`}
        >
          {pageNumber}
        </button>
      ))}

      {/* Next Page */}
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        className={buttonClass}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}

export default Pagination;
