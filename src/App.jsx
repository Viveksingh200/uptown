import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { LeadProvider } from "./context/LeadContext";
import Dashboard from "./pages/Dashboard";
import LeadDetails from "./pages/LeadDetails";
import Leads from "./pages/Leads";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <LeadProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/leads/:id" element={<LeadDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LeadProvider>
    </BrowserRouter>
  );
}

export default App;
