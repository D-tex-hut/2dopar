import "./MainTemplate.css";
import DashboardCard from "../components/organismo/DashboardCard";

export default function MainTemplate() {
  return (
    <div className="main-container">
      <DashboardCard />
      <DashboardCard />
      <DashboardCard />
    </div>
  );
}