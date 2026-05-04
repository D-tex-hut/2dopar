import Card from "../moleculas/Card";
import MainInfo from "../moleculas/MainInfo";
import Indicator from "../moleculas/Indicator";

export default function DashboardCard() {
  return (
    <Card>
      <MainInfo />
      <Indicator />
    </Card>
  );
}