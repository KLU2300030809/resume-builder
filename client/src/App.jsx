import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import ResumeBuilder from "./pages/ResumeBuilder";
import Preview from "./pages/Preview";
import ATSGuide from "./pages/ATSGuide";
import PDFViewer from "./pages/PDFViewer";
import Features from "./components/home/Features";
import Footer from "./components/home/Footer";
import Login from "./pages/Login";

import api from "./configs/api";
import { login, setLoading } from "./app/features/authSlice";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";

const App = () => {
  const [resumes, setResumes] = useState([]);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const getUserData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      dispatch(setLoading(false));
      return;
    }

    try {
      const { data } = await api.get("/api/users/data", {
        headers: { Authorization: `Bearer ${token}` },
      });

      dispatch(
        login({
          token,
          user: data.user,
        })
      );
    } catch (error) {
  console.error("Auth failed:", error);
  localStorage.removeItem("token");
  dispatch(setLoading(false));
}

  };

  useEffect(() => {
    getUserData();
  }, []);

  if (loading) return <div>Loading...</div>; // wait until user data fetched

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/ats-guide" element={<ATSGuide />} />
        <Route path="/contact" element={<Footer />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<Dashboard resumes={resumes} setResumes={setResumes} />}
          />
          <Route path="builder/:resumeId" element={<ResumeBuilder resumes={resumes} />} />
          <Route path="pdf/:resumeId" element={<PDFViewer resumes={resumes} />} />
        </Route>

        <Route path="/view/:resumeId" element={<Preview />} />
      </Routes>
    </>
  );
};

export default App;
