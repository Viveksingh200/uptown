import { createContext, useCallback, useContext, useState } from "react";
import api, { getErrorMessage } from "../api/axios";

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [dashboard, setDashboard] = useState(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showMessage(text) {
    setMessage(text);
    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  // Get all leads with search, filter, and sort
  const fetchLeads = useCallback(async (filters = {}) => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.source) params.source = filters.source;
      if (filters.status) params.status = filters.status;
      if (filters.sort) params.sort = filters.sort;

      const res = await api.get("/leads", { params });
      setLeads(res.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // Get dashboard summary metrics
  const fetchDashboard = useCallback(async () => {
    setDashboardLoading(true);
    setDashboardError("");
    try {
      const res = await api.get("/dashboard");
      setDashboard(res.data.data);
    } catch (err) {
      setDashboardError(getErrorMessage(err));
    } finally {
      setDashboardLoading(false);
    }
  }, []);

  // Create a new lead
  async function createLead(leadData) {
    const res = await api.post("/leads", leadData);
    const newLead = res.data.data;
    setLeads((prev) => [newLead, ...prev]);
    showMessage("Lead added successfully");
    fetchDashboard();
    return newLead;
  }

  // Update lead fields or status
  async function updateLead(id, updatedFields) {
    const res = await api.patch(`/leads/${id}`, updatedFields);
    const updatedLead = res.data.data;
    setLeads((prev) =>
      prev.map((lead) => (lead._id === id ? updatedLead : lead))
    );
    showMessage("Lead updated successfully");
    fetchDashboard();
    return updatedLead;
  }

  // Add a follow-up note to a lead
  async function addLeadNote(id, text) {
    const res = await api.post(`/leads/${id}/notes`, { text });
    const updatedLead = res.data.data;
    setLeads((prev) =>
      prev.map((lead) => (lead._id === id ? updatedLead : lead))
    );
    showMessage("Note added");
    return updatedLead;
  }

  // Delete a lead
  async function deleteLead(id) {
    await api.delete(`/leads/${id}`);
    setLeads((prev) => prev.filter((lead) => lead._id !== id));
    showMessage("Lead deleted");
    fetchDashboard();
  }

  return (
    <LeadContext.Provider
      value={{
        leads,
        loading,
        error,
        dashboard,
        dashboardLoading,
        dashboardError,
        isAddModalOpen,
        setIsAddModalOpen,
        message,
        setMessage,
        fetchLeads,
        fetchDashboard,
        createLead,
        updateLead,
        addLeadNote,
        deleteLead,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLeads() {
  return useContext(LeadContext);
}
