import { Loader2 } from "lucide-react";

function Loader({ label = "Loading...", fullPage = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-slate-500 ${
        fullPage ? "min-h-[320px]" : "py-10"
      }`}
    >
      <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}

export default Loader;
