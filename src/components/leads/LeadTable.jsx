import { ChevronRight, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatBudget, formatCompactBudget, formatDate } from "../../utils/leadUtils";
import StatusBadge from "../common/StatusBadge";
import LeadCard from "./LeadCard";

function LeadTable({ leads, onDelete }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="hidden overflow-hidden rounded-md border border-slate-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Name
                </th>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Contact
                </th>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Budget
                </th>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Location
                </th>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Source
                </th>
                <th className="px-5 py-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Status
                </th>
                <th className="px-5 py-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {leads.map((lead) => (
                <tr
                  key={lead._id}
                  onClick={() => navigate(`/leads/${lead._id}`)}
                  className="group cursor-pointer transition hover:bg-indigo-50/35"
                >
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-slate-900 group-hover:text-indigo-700">
                      {lead.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {lead.propertyType} • {formatDate(lead.createdAt)}
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="text-sm font-medium text-slate-800">
                      {lead.phone}
                    </div>
                    <div className="mt-0.5 max-w-[190px] truncate text-xs text-slate-500">
                      {lead.email || "No email"}
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="text-sm font-semibold text-slate-900">
                      {formatCompactBudget(lead.budget)}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {formatBudget(lead.budget)}
                    </div>
                  </td>

                  <td className="px-5 py-3.5 text-sm text-slate-700">
                    {lead.location}
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {lead.source}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <StatusBadge status={lead.status} />
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      {onDelete && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(lead);
                          }}
                          className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                          title="Delete lead"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                      <span className="rounded-lg p-1 text-slate-400 transition group-hover:text-indigo-600">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:hidden">
        {leads.map((lead) => (
          <LeadCard key={lead._id} lead={lead} onDelete={onDelete} />
        ))}
      </div>
    </>
  );
}

export default LeadTable;
