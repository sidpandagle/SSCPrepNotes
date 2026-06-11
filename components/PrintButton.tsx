'use client';

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="no-print p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm"
      aria-label="Print / Export PDF"
    >
      🖨️ Print
    </button>
  );
}
