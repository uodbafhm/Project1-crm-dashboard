import { useState } from "react";
import { LangProvider, useLang } from "./context/LangContext";
import { DataProvider } from "./context/DataContext";
import DentalSidebar from "./components/DentalSidebar";
import DentalHeader from "./components/DentalHeader";
import DentalStats from "./components/DentalStats";
import RevenueChartDental from "./components/RevenueChartDental";
import TreatmentsChart from "./components/TreatmentsChart";
import DoctorsWidget from "./components/DoctorsWidget";
import TopPatients from "./components/TopPatients";
import DentalActivity from "./components/DentalActivity";
import WeeklyCalendar from "./components/WeeklyCalendar";
import AppointmentsToday from "./components/AppointmentsToday";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import TreatmentsPage from "./pages/TreatmentsPage";
import BillingPage from "./pages/BillingPage";
import DoctorsPage from "./pages/DoctorsPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import WaitingRoomPage from "./pages/WaitingRoomPage";
import NewAppointmentModal from "./components/NewAppointmentModal";

function DashboardContent() {
  const [activePage, setActivePage] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isRTL } = useLang();

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <>
            <DentalStats />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                <RevenueChartDental />
              </div>
              <div>
                <TreatmentsChart />
              </div>
            </div>
            <WeeklyCalendar onNewAppointment={() => setIsModalOpen(true)} />
            <AppointmentsToday
              onView={() => setActivePage("appointments")}
              onEdit={() => setActivePage("appointments")}
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <DoctorsWidget />
              <TopPatients />
              <DentalActivity />
            </div>
          </>
        );
      case "waiting":
        return <WaitingRoomPage />;
      case "appointments":
        return <AppointmentsPage />;
      case "patients":
        return <PatientsPage />;
      case "treatments":
        return <TreatmentsPage />;
      case "billing":
        return <BillingPage />;
      case "doctors":
        return <DoctorsPage />;
      case "reports":
        return <ReportsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <DentalSidebar activePage={activePage} setActivePage={setActivePage} />

      <div className={`min-h-screen flex flex-col transition-all duration-300 ${isRTL ? "mr-[72px]" : "ml-[72px]"}`}>
        <DentalHeader
          activePage={activePage}
          onNewAppointment={() => setIsModalOpen(true)}
        />
        <main className="flex-1 p-6 space-y-5">
          {renderPage()}
        </main>
      </div>

      <NewAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <DataProvider>
        <DashboardContent />
      </DataProvider>
    </LangProvider>
  );
}
