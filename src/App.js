import Card from "./components/moleculas/Card";
import MainInfo from "./components/moleculas/MainInfo";
import Indicator from "./components/moleculas/Indicator";

function App() {
  return (
    <div style={{
      background: "#121212",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <Card>
        <MainInfo />
        <Indicator />
      </Card>
    </div>
  );
}

export default App;