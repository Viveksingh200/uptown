function StatusBadge({ status, size = "sm" }) {
  let badgeClass = "bg-slate-100 text-slate-700 ring-slate-500/20";
  let dotClass = "bg-slate-400";

  if (status === "New") {
    badgeClass = "bg-blue-50 text-blue-700 ring-blue-600/20";
    dotClass = "bg-blue-500";
  } else if (status === "Contacted") {
    badgeClass = "bg-amber-50 text-amber-700 ring-amber-600/20";
    dotClass = "bg-amber-500";
  } else if (status === "Site Visit") {
    badgeClass = "bg-purple-50 text-purple-700 ring-purple-600/20";
    dotClass = "bg-purple-500";
  } else if (status === "Closed") {
    badgeClass = "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    dotClass = "bg-emerald-500";
  }

  const sizeClass = size === "md" ? "px-3 py-1 text-xs" : "px-2.5 py-0.5 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ring-1 ring-inset ${sizeClass} ${badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {status || "Unknown"}
    </span>
  );
}

export default StatusBadge;
