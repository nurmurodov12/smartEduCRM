import React, { useState } from "react";
import "./sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [activMenu, setActiveMenu] = useState("dashboard");

  return (
    <div className="sidebar w-64 h-full fixed">
      <div className="sidebar-top">
        <h2>Smart EduCRM</h2>
      </div>

      <div className="sidebar-bottom">
        <Link to={"/"}>
          <div
            className={`sidebar-nav ${activMenu === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveMenu("dashboard")}
          >
            <button className="cursor-pointer ">
              <i class="fa-solid fa-chart-bar"></i>Dashboard
            </button>
          </div>
        </Link>

        <Link to={"/students"}>
          <div
            className={`sidebar-nav ${activMenu === "students" ? "active" : ""}`}
            onClick={() => setActiveMenu("students")}
          >
            <button className="cursor-pointer">
              <i class="fa-regular fa-user"></i>Students
            </button>
          </div>
        </Link>

        <Link to={"/schedule"}>
          <div
            className={`sidebar-nav ${activMenu === "schedule" ? "active" : ""}`}
            onClick={() => setActiveMenu("schedule")}
          >
            <button className="cursor-pointer">
              <i class="fa-regular fa-calendar"></i>Schedule
            </button>
          </div>
        </Link>

        <Link to={"./belling"}>
          <div
            className={`sidebar-nav ${activMenu === "belling" ? "active" : ""}`}
            onClick={() => setActiveMenu("belling")}
          >
            <button className="cursor-pointer">
              <i class="fa-regular fa-credit-card"></i>Belling
            </button>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
