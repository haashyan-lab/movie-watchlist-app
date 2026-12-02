import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="pagination">
      <button type="button" className="btn-page" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>
        <ChevronLeft size={18} /><span>Prev</span>
      </button>
      <span className="page-info">
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
      </span>
      <button type="button" className="btn-page" disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)}>
        <span>Next</span><ChevronRight size={18} />
      </button>
    </div>
  );
}
