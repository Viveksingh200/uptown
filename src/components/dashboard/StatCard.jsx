function StatCard({ title, value, subtitle, icon: Icon, accent = "indigo" }) {
  let iconBgClass = "bg-indigo-50 text-indigo-600";
  if (accent === "emerald") iconBgClass = "bg-emerald-50 text-emerald-600";
  if (accent === "amber") iconBgClass = "bg-amber-50 text-amber-600";
  if (accent === "purple") iconBgClass = "bg-purple-50 text-purple-600";

  return (
    <div className="rounded-md border border-slate-200 bg-white p-4 transition hover:border-slate-300 sm:p-5">
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 sm:mt-1.5">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${iconBgClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}

export default StatCard;
