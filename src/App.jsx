import { BrowserRouter, Routes, Route } from "react-router-dom";
import Registration from "./pages/user/components/Registration";
import Dashboard from "./pages/user/components/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Registration />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
