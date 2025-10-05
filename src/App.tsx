import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import StopwatchPage from "./pages/StopwatchPage";
import WorldClockPage from "./pages/WorldClockPage";
import TopNav from "./components/TopNav";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
    <Layout>
      <TopNav />
      <Routes>
        <Route path="/" element={<Navigate to="/stopwatch" />} />
        <Route path="/stopwatch" element={<StopwatchPage />} />
        <Route path="/world-clock" element={<WorldClockPage />} />
      </Routes>
    </Layout>
    </BrowserRouter>
  );
}

export default App;
