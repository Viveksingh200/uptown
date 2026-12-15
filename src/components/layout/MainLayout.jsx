import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useLeads } from "../../context/LeadContext";
import Model from "../common/Model";
import LeadForm from "../leads/LeadForm";
import Header from "./Header";
import Sidebar from "./Sidebar";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAddModalOpen, setIsAddModalOpen, createLead, message, setMessage } =
    useLeads();

  async function handleAddLead(formData) {
    await createLead(formData);
    setIsAddModalOpen(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-screen min-w-0 flex-col lg:pl-64">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      <Model
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Lead"
        subtitle="Capture a prospective real estate buyer or investor"
      >
        <LeadForm
          onSubmit={handleAddLead}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Model>

      {message && (
        <div className="fixed right-4 bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 sm:left-auto sm:max-w-sm">
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
          <span className="flex-1">{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="rounded-md p-0.5 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
