
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/home/Footer";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import ResumeBuilder from "./pages/ResumeBuilder";
import Preview from "./pages/Preview";
import Login from "./pages/Login";
import Features from "./components/home/Features";
import ATSGuide from "./pages/ATSGuide";
import PDFViewer from "./pages/PDFViewer";
import ProtectedRoute from "./components/ProtectedRoute";
const App = () => {
  const [resumes, setResumes] = useState([]); // App-level resumes

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/ats-guide" element={<ATSGuide />} />
      <Route path="/features" element={<Features />} />
<Route path="/contact" element={<Footer/>}></Route>
      <Route path="/app" element={<Layout />}>
        <Route index element={<Dashboard resumes={resumes} setResumes={setResumes} />} />
        <Route path="builder/:resumeId" element={<ResumeBuilder resumes={resumes} />} />
        <Route path="pdf/:resumeId" element={<PDFViewer resumes={resumes} />} />
      </Route>
<Route
  path="/app"
  element={
    <ProtectedRoute>
      <Layout />
    </ProtectedRoute>
  }
>
  <Route index element={<Dashboard resumes={resumes} setResumes={setResumes} />} />
</Route>

      <Route path="/view/:resumeId" element={<Preview />} />
    </Routes>
  );
};

export default App;