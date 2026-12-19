import React from "react";

export default function RoomsLoading() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 py-20" role="status" aria-label="Loading rooms">
      <div className="h-12 w-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Loading rooms…</p>
    </div>
  );
}
