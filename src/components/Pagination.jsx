import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, onPageChange }) {
  const safeTotal = Math.min(totalPages || 1, 500);
  return (
    <div className="pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={page <= 1}><ChevronLeft size={17} /> Previous</button>
      <span>Page <strong>{page}</strong> of {safeTotal}</span>
      <button onClick={() => onPageChange(page + 1)} disabled={page >= safeTotal}>Next <ChevronRight size={17} /></button>
    </div>
  );
}
