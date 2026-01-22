import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AdminPanel from "./components/AdminPanel";
import OverlayView from "./components/OverlayView";
import { OverlayProvider } from "./context/OverlayContext";

function App() {
  return (
    <Router>
      <OverlayProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/overlay" element={<OverlayView />} />
        </Routes>
      </OverlayProvider>
    </Router>
  );
}

export default App;
