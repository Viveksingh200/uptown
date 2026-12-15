import { Menu, Plus } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLeads } from "../../context/LeadContext";

function Header({ onMenuClick }) {
  const { pathname } = useLocation();
  const { setIsAddModalOpen } = useLeads();

  let title = "Uptown CRM";
  let subtitle = "Real estate lead management";

  if (pathname === "/") {
    title = "Dashboard";
    subtitle = "Overview of your real estate lead pipeline and conversion metrics";
  } else if (pathname === "/leads") {
    title = "Leads";
    subtitle = "Search, filter, sort, and manage incoming property inquiries";
  } else if (pathname.startsWith("/leads/")) {
    title = "Lead Details";
    subtitle = "Review lead profile, update pipeline stage, and log follow-up notes";
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-slate-900">
            {title}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsAddModalOpen(true)}
        className="inline-flex shrink-0 items-center gap-2 rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        <Plus className="h-4 w-4" />
        <span>Add Lead</span>
      </button>
    </header>
  );
}

export default Header;
