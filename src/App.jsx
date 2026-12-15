import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { useEffect } from "react";

import { useDispatch } from "react-redux";

import { fetchStudents } from "./features/students/studentSlice";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";

import Students from "./pages/Students";

import Attendance from "./pages/Attendance";

import Reports from "./pages/Reports";

function AppContent() {

  const dispatch = useDispatch();

  useEffect(() => {

    dispatch(fetchStudents());

  }, [dispatch]);

  return (

    <>

      <Navbar />

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/students" element={<Students />} />

        <Route path="/attendance" element={<Attendance />} />

        <Route path="/reports" element={<Reports />} />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <footer>

        Student Attendance Management System

        <br />

        Assignment 13

      </footer>

    </>

  );

}

export default function App() {

  return (

    <BrowserRouter>

      <AppContent />

    </BrowserRouter>

  );

}