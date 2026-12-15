import { ArrowRight, MapPin, Phone, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatCompactBudget, formatDate } from "../../utils/leadUtils";
import StatusBadge from "../common/StatusBadge";

function LeadCard({ lead, onDelete }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/leads/${lead._id}`)}
      className="cursor-pointer rounded-md border border-slate-200 bg-white p-4 transition hover:border-indigo-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-slate-900">
            {lead.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {lead.propertyType} • Added {formatDate(lead.createdAt)}
          </p>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-2">
        <div className="flex items-center gap-1.5 truncate">
          <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{lead.phone}</span>
        </div>
        <div className="flex items-center gap-1.5 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{lead.location}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
        <div>
          <span className="text-xs text-slate-400">Budget: </span>
          <span className="text-sm font-semibold text-slate-900">
            {formatCompactBudget(lead.budget)}
          </span>
          <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {lead.source}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(lead);
              }}
              className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600">
            View
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default LeadCard;
