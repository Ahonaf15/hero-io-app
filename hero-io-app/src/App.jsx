import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Home from "./pages/Home";
import AllApps from "./pages/AllApps";
import AppDetails from "./pages/AppDetails";
import MyInstallation from "./pages/MyInstallation";
import ErrorPage from "./pages/ErrorPage";

const AppLayout = () => {
  const location = useLocation();
  const [navLoading, setNavLoading] = useState(false);

  useEffect(() => {
    setNavLoading(true);
    const timer = setTimeout(() => {
      setNavLoading(false);
    }, 220);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] text-[#0f172a]">
      <Toaster position="top-right" />
      <Navbar />

      <main className="flex-1">
        {navLoading ? (
          <Loader text="Loading page..." />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apps" element={<AllApps />} />
            <Route path="/apps/:id" element={<AppDetails />} />
            <Route path="/installation" element={<MyInstallation />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        )}
      </main>

      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;