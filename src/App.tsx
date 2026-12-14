import "./App.css";
import AppRoutes from "./app/routes/AppRoutes";
import Navbar from "./components/Navbar";
// import Home from "./components"

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <AppRoutes/>
      
    </div>
  );
}

export default App;
