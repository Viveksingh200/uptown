import { AlertCircle, Plus, RefreshCw, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loader from "../components/common/Loader";
import Model from "../components/common/Model";
import LeadFilters from "../components/leads/LeadFilters";
import LeadTable from "../components/leads/LeadTable";
import { useLeads } from "../context/LeadContext";

function Leads() {
  const [searchParams] = useSearchParams();
  const { leads, loading, error, fetchLeads, deleteLead, setIsAddModalOpen } =
    useLeads();

  const [search, setSearch] = useState("");
  const [source, setSource] = useState(searchParams.get("source") || "");
  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [sort, setSort] = useState("newest");

  const [leadToDelete, setLeadToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const hasFilters = Boolean(search || source || status || sort !== "newest");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads({ search, source, status, sort });
    }, 300);

    return () => clearTimeout(timer);
  }, [search, source, status, sort, fetchLeads]);

  function handleReset() {
    setSearch("");
    setSource("");
    setStatus("");
    setSort("newest");
  }

  async function handleConfirmDelete() {
    if (!leadToDelete) return;
    setDeleting(true);
    try {
      await deleteLead(leadToDelete._id);
      setLeadToDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
            <Users className="h-3.5 w-3.5 text-indigo-600" />
            {leads.length} {leads.length === 1 ? "lead" : "leads"}
          </span>
          {hasFilters && (
            <span className="text-xs text-slate-500">Filtered results</span>
          )}
        </div>
      </div>

      <LeadFilters
        search={search}
        setSearch={setSearch}
        source={source}
        setSource={setSource}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
        onReset={handleReset}
      />

      {loading ? (
        <Loader label="Loading leads..." fullPage />
      ) : error ? (
        <div className="rounded-md border border-rose-200 bg-rose-50 p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-rose-500" />
          <h2 className="mt-3 text-base font-semibold text-rose-900">
            Could not load leads
          </h2>
          <p className="mt-1 text-sm text-rose-700">{error}</p>
          <button
            type="button"
            onClick={() => fetchLeads({ search, source, status, sort })}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-white p-10 text-center">
          <Users className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-base font-semibold text-slate-900">
            {hasFilters ? "No matching leads found" : "No leads yet"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {hasFilters
              ? "Try adjusting your search term, source, or status filters."
              : "Start capturing property inquiries by adding your first lead."}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {hasFilters ? (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset Filters
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Add Lead
              </button>
            )}
          </div>
        </div>
      ) : (
        <LeadTable leads={leads} onDelete={(lead) => setLeadToDelete(lead)} />
      )}

      <Model
        isOpen={Boolean(leadToDelete)}
        onClose={() => !deleting && setLeadToDelete(null)}
        title="Delete Lead"
        subtitle="This action cannot be undone"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to permanently remove{" "}
          <span className="font-semibold text-slate-900">
            {leadToDelete?.name}
          </span>{" "}
          and all associated follow-up notes?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={deleting}
            onClick={() => setLeadToDelete(null)}
            className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleConfirmDelete}
            className="rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete Lead"}
          </button>
        </div>
      </Model>
    </div>
  );
}

export default Leads;
