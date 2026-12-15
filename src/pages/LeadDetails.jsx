import {
  AlertCircle,
  ArrowLeft,
  Building,
  Calendar,
  IndianRupee,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Share2,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage } from "../api/axios";
import Loader from "../components/common/Loader";
import Model from "../components/common/Model";
import StatusBadge from "../components/common/StatusBadge";
import LeadForm from "../components/leads/LeadForm";
import LeadNotes from "../components/leads/LeadNotes";
import { useLeads } from "../context/LeadContext";
import {
  formatBudget,
  formatCompactBudget,
  formatDateTime,
  LEAD_STATUSES,
} from "../utils/leadUtils";

function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateLead, addLeadNote, deleteLead } = useLeads();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadLead() {
      try {
        const res = await api.get(`/leads/${id}`);
        setLead(res.data.data);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadLead();
  }, [id]);

  async function handleRetry() {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/leads/${id}`);
      setLead(res.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(newStatus) {
    if (!lead || lead.status === newStatus || updatingStatus) return;
    setUpdatingStatus(true);
    try {
      const updated = await updateLead(lead._id, { status: newStatus });
      setLead(updated);
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleEditSubmit(formData) {
    const updated = await updateLead(lead._id, formData);
    setLead(updated);
    setIsEditOpen(false);
  }

  async function handleAddNote(text) {
    const updated = await addLeadNote(lead._id, text);
    setLead(updated);
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteLead(lead._id);
      navigate("/leads", { replace: true });
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <Loader label="Loading lead details..." fullPage />;
  }

  if (error || !lead) {
    return (
      <div className="space-y-4">
        <Link
          to="/leads"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads
        </Link>

        <div className="rounded-md border border-rose-200 bg-rose-50 p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-rose-500" />
          <h2 className="mt-3 text-base font-semibold text-rose-900">
            Unable to load lead
          </h2>
          <p className="mt-1 text-sm text-rose-700">
            {error || "Lead not found"}
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-4 rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/leads"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-white px-3.5 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Header & Status Switcher */}
      <div className="rounded-md border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {lead.name}
          </h2>
          <StatusBadge status={lead.status} size="md" />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Created {formatDateTime(lead.createdAt)}
          </span>
          <span>Updated {formatDateTime(lead.updatedAt)}</span>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Update Lead Status
            </span>
            {updatingStatus && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Updating...
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {LEAD_STATUSES.map((item) => (
              <button
                key={item}
                type="button"
                disabled={updatingStatus}
                onClick={() => handleStatusChange(item)}
                className={`rounded-md border px-3.5 py-2.5 text-sm font-semibold transition ${
                  lead.status === item
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lead Information + Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-md border border-slate-200 bg-white p-4 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Lead Information
            </h2>

            <div className="mt-4 divide-y divide-slate-100">
              <div className="flex items-start gap-3 py-3.5 first:pt-0">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500">
                    Phone Number
                  </p>
                  <a
                    href={`tel:${lead.phone}`}
                    className="mt-0.5 block break-words text-sm font-semibold text-indigo-600 hover:underline"
                  >
                    {lead.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500">
                    Email Address
                  </p>
                  {lead.email ? (
                    <a
                      href={`mailto:${lead.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-indigo-600 hover:underline"
                    >
                      {lead.email}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      Not provided
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <IndianRupee className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Budget</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {formatBudget(lead.budget)} ({formatCompactBudget(lead.budget)})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Preferred Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {lead.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Building className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Property Type
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {lead.propertyType}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5 last:pb-0">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Share2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Lead Source
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {lead.source}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeadNotes notes={lead.notes || []} onAddNote={handleAddNote} />
        </div>
      </div>

      <Model
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Lead"
        subtitle="Update contact, property requirement, or pipeline stage"
      >
        <LeadForm
          initialData={lead}
          onSubmit={handleEditSubmit}
          onCancel={() => setIsEditOpen(false)}
        />
      </Model>

      <Model
        isOpen={isDeleteOpen}
        onClose={() => !deleting && setIsDeleteOpen(false)}
        title="Delete Lead"
        subtitle="This action cannot be undone"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-900">{lead.name}</span>?
          All follow-up notes will be permanently removed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={deleting}
            onClick={() => setIsDeleteOpen(false)}
            className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete Lead"}
          </button>
        </div>
      </Model>
    </div>
  );
}

export default LeadDetails;
