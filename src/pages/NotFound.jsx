import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-md border border-slate-200 bg-white p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
        <Compass className="h-7 w-7" />
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900">Page not found</h2>
      <p className="mt-1.5 max-w-sm text-sm text-slate-500">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Go to Dashboard
        </Link>
        <Link
          to="/leads"
          className="rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View Leads
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
