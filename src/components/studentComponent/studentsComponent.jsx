import React from "react";
import "./studentsComponent.css";
import Students from "../students/students";

const StudentsComponent = () => {
  return (
    <div className="container p-[35px]">
      <div className="student-component-title">
        <div className="flex items-center gap-4.5">
          <i class="fa-solid fa-users text-blue-700 text-2xl"></i>
          <h1 className="text-[32px] font-bold">Students</h1>
        </div>

        <p className="text-gray-600">Manage all student records and information</p>
      </div>

      <Students/>
    </div>
  );
};

export default StudentsComponent;
