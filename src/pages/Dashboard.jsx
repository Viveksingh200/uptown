import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  RefreshCw,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/common/StatusBadge";
import StatCard from "../components/dashboard/StatCard";
import { useLeads } from "../context/LeadContext";
import {
  formatCompactBudget,
  formatDate,
  LEAD_SOURCES,
  LEAD_STATUSES,
} from "../utils/leadUtils";

function Dashboard() {
  const navigate = useNavigate();
  const {
    leads,
    loading,
    dashboard,
    dashboardLoading,
    dashboardError,
    fetchDashboard,
    fetchLeads,
    setIsAddModalOpen,
  } = useLeads();

  useEffect(() => {
    fetchDashboard();
    fetchLeads({ sort: "newest" });
  }, [fetchDashboard, fetchLeads]);

  if (dashboardLoading && !dashboard) {
    return <Loader label="Loading dashboard metrics..." fullPage />;
  }

  if (dashboardError && !dashboard) {
    return (
      <div className="rounded-md border border-rose-200 bg-rose-50 p-6 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-rose-500" />
        <h2 className="mt-3 text-base font-semibold text-rose-900">
          Failed to load dashboard
        </h2>
        <p className="mt-1 text-sm text-rose-700">{dashboardError}</p>
        <button
          type="button"
          onClick={() => {
            fetchDashboard();
            fetchLeads({ sort: "newest" });
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  const totalLeads = dashboard?.totalLeads || 0;
  const closedLeads = dashboard?.closedLeads || 0;
  const conversionRate = dashboard?.conversionRate || 0;
  const activePipeline = Math.max(0, totalLeads - closedLeads);
  const bySource = dashboard?.bySource || [];
  const byStatus = dashboard?.byStatus || [];

  function getSourceCount(sourceName) {
    const found = bySource.find((item) => item._id === sourceName);
    return found ? found.count : 0;
  }

  function getStatusCount(statusName) {
    const found = byStatus.find((item) => item._id === statusName);
    return found ? found.count : 0;
  }

  function getStatusBarColor(statusName) {
    if (statusName === "New") return "bg-blue-500";
    if (statusName === "Contacted") return "bg-amber-500";
    if (statusName === "Site Visit") return "bg-purple-500";
    if (statusName === "Closed") return "bg-emerald-500";
    return "bg-slate-400";
  }

  const recentLeads = leads.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Leads"
          value={totalLeads}
          subtitle="All captured inquiries"
          icon={Users}
          accent="indigo"
        />
        <StatCard
          title="Active Pipeline"
          value={activePipeline}
          subtitle="New, Contacted & Site Visit"
          icon={BarChart3}
          accent="amber"
        />
        <StatCard
          title="Closed Deals"
          value={closedLeads}
          subtitle="Successfully converted"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Conversion Rate"
          value={`${conversionRate}%`}
          subtitle="Closed / Total leads"
          icon={TrendingUp}
          accent="purple"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-md border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Leads by Source
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Channel performance across acquisition sources
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {totalLeads} total
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {LEAD_SOURCES.map((sourceName) => {
              const count = getSourceCount(sourceName);
              const percent = totalLeads
                ? Math.round((count / totalLeads) * 100)
                : 0;

              return (
                <button
                  key={sourceName}
                  type="button"
                  onClick={() => navigate(`/leads?source=${sourceName}`)}
                  className="block w-full rounded-md p-1.5 text-left transition hover:bg-slate-50"
                >
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {sourceName}
                    </span>
                    <span className="text-xs font-semibold text-slate-900">
                      {count}{" "}
                      <span className="font-normal text-slate-400">
                        ({percent}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Status Distribution
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Click any stage to filter matching leads
              </p>
            </div>
            <Link
              to="/leads"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Manage pipeline
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {LEAD_STATUSES.map((statusName) => {
              const count = getStatusCount(statusName);
              const percent = totalLeads
                ? Math.round((count / totalLeads) * 100)
                : 0;

              return (
                <button
                  key={statusName}
                  type="button"
                  onClick={() => navigate(`/leads?status=${statusName}`)}
                  className="block w-full rounded-md border border-slate-100 bg-slate-50/60 p-3.5 text-left transition hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <StatusBadge status={statusName} />
                    <span className="text-sm font-semibold text-slate-900">
                      {count}{" "}
                      <span className="text-xs font-normal text-slate-500">
                        ({percent}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${getStatusBarColor(
                        statusName
                      )}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recent Leads
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Latest inquiries added to your CRM
            </p>
          </div>
          <Link
            to="/leads"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4">
          {loading && leads.length === 0 ? (
            <Loader label="Loading recent leads..." />
          ) : recentLeads.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No leads captured yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Add your first real estate lead to see live metrics and pipeline tracking.
              </p>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Add First Lead
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentLeads.map((lead) => (
                <div
                  key={lead._id}
                  onClick={() => navigate(`/leads/${lead._id}`)}
                  className="grid cursor-pointer grid-cols-1 gap-2.5 py-3 transition hover:bg-slate-50/80 sm:grid-cols-12 sm:items-center sm:px-2"
                >
                  <div className="min-w-0 sm:col-span-6">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {lead.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {lead.propertyType} • {lead.location} • {lead.source}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:col-span-6 sm:grid sm:grid-cols-2 sm:items-center">
                    <div className="flex justify-start">
                      <StatusBadge status={lead.status} />
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">
                        {formatCompactBudget(lead.budget)}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {formatDate(lead.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
