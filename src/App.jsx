import { useState } from "react";
import "./App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Sidebar from "./components/sidebar/sidebar";
import Dashboard from "./components/dashboard/dashboard";
import Students from "./components/students/students";
import StudentsComponent from "./components/studentComponent/studentsComponent";
import Schedule from "./components/schedule/schedule";
import Belling from "./components/belling/belling";

function App() {
  return (
    <BrowserRouter>
      <div className="layout flex h-screen overflow-hidden">
        <Sidebar />
        
        <div className="main-content flex-1 ml-64 h-screen overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<StudentsComponent />} />
            <Route path="/schedule" element={<Schedule/>}/>
            <Route path="/belling" element={<Belling/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
