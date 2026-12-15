import { RotateCcw, Search, X } from "lucide-react";
import { LEAD_SOURCES, LEAD_STATUSES } from "../../utils/leadUtils";

function LeadFilters({
  search,
  setSearch,
  source,
  setSource,
  status,
  setStatus,
  sort,
  setSort,
  onReset,
}) {
  const hasFilters = search || source || status || sort !== "newest";

  return (
    <div className="rounded-md border border-slate-200 bg-white p-3.5 sm:p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12">
        <div className="relative sm:col-span-2 md:col-span-5">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by lead name or phone..."
            className="w-full rounded-md border border-slate-200 bg-slate-50/70 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="md:col-span-2">
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="">All Sources</option>
            {LEAD_SOURCES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="">All Statuses</option>
            {LEAD_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 sm:col-span-2 md:col-span-3">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="budgetHigh">Budget: High to Low</option>
            <option value="budgetLow">Budget: Low to High</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              title="Reset filters"
              className="inline-flex shrink-0 items-center justify-center rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeadFilters;
