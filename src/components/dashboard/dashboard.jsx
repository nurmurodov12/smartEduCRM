import React, { use, useEffect, useState } from "react";
import "./dashboard.css";
import RevenueChart from "../RevenueChart/revenueChart";
import TodayPlan from "../RevenueChart/todayPlan";
import PaymetRevenue from "../paymetRevenue/paymetRevenue";
import Students from "../students/students";
import { data } from "react-router-dom";

const Dashboard = () => {
  const [isOpenForEdit, setIsOpenForEdit] = useState(false);
  const [selectId, setSelectId] = useState(null);
  const [addLesson, setAddLesson] = useState(false);

  const [newTime, setNewTime] = useState("");
  const [newCourse, setNewCourse] = useState("");

  const [paidStudents, setPaidStudents] = useState([]);
  const [pendingStudents, setPendingStudents] = useState([]);

  const [fakerData, setFakerData] = useState([]);

  const [addTime, setAddTime] = useState("");
  const [addCourse, setAddCourse] = useState("");
  const [data, setData] = useState([]);
  const [paymentData, setPaymentData] = useState([])

  useEffect(() => {
    async function dataJson() {
      const response = await fetch("http://localhost:3000/students");
      const resJson = await response.json();

      const responseForPayments = await fetch("http://localhost:3000/payments") 
      const resJsonPayments = await responseForPayments.json()

      setPaymentData(resJsonPayments)
      setData(resJson);
      setFakerData(resJson);
    }

    dataJson();
  }, []);
  

  

  useEffect(() => {
    const paidedStudent = paymentData.filter((val) => {
      return val.status === "completed"
    });

    const pendingStudent = paymentData.filter((val) => {
      return val.status === "pending"
    });

    setPaidStudents(paidedStudent);
    setPendingStudents(pendingStudent);
  }, [paymentData]);

  

  const obj = {
    time: newTime,
    course_name: newCourse,
  };

  const addObjForLesson = {
    time: addTime,
    course_name: addCourse,
  };

  function editStudent(id) {
    setIsOpenForEdit(true);
    setSelectId(id);
  }

  function addLessonNew() {
    setAddLesson(true);
  }

  function addLessonForApi() {
    if (/^[0-9:]{5}$/.test(addTime) && /^[a-zA-Z ]+$/.test(addCourse)) {
      fetch("http://localhost:3000/todayPlan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(addObjForLesson),
      });
    } else {
      alert("There is something error");
    }
  }

  function editTime() {
    if (/^[0-9:]{5}$/.test(newTime) && /^[A-Za-z" "]+$/.test(newCourse)) {
      fetch(`http://localhost:3000/todayPlan/${selectId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
      });
      setIsOpenForEdit(false);
    } else {
      alert("Please time most number and course most letter");
    }
  }

  function deleteLesson(id) {
    fetch(`http://localhost:3000/todayPlan/${id}`, {
      method: "DELETE",
    });
  }

  return (
    <div className="container bg-[#F8FAFC] px-[30px] py-[25px]">
      <div className="dashboard-title flex justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h2>
          <p className="text-slate-600">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="student-paids  gap-7">
        <div className="student-paid w-[400px]  border-[0.5px] border-sky-400">
          <p className="text-slate-700 font-medium text-[15px] pb-2">
            Total Students
          </p>

          <h2 className="text-blue-700 text-[33px] font-bold">
            {data.length}
          </h2>
        </div>

        <div className="student-paid w-[400px] border-[0.5px] border-green-400">
          <p className="text-slate-700 font-medium text-[15px] pb-2">
            Paid Students
          </p>

          <div className="flex items-end gap-3">
            <h2 className="text-green-700 text-[33px] font-bold">
              {paidStudents.length}
            </h2>
            <div className="bg-green-200 p-1 text-green-900 w-[80px] h-[25px] flex items-center justify-center rounded-[20px] text-[15px] ">
              Success
            </div>
          </div>
        </div>

        <div className="student-paid w-[400px]  border-[0.5px] border-red-400">
          <p className="text-slate-700 font-medium text-[15px] pb-2">
            Outstanding Debt
          </p>

          <div className="flex items-end gap-4">
            <h2 className="text-red-700 text-[33px] font-bold">
              {pendingStudents.length}
            </h2>
            <div className="bg-red-200 p-1 text-green-red w-[80px] h-[25px] flex items-center justify-center rounded-[20px] text-[15px] ">
              Warning
            </div>
          </div>
        </div>
      </div>
      {addLesson ? (
        <div className="modal">
          <button
            className="cursor-pointer modal-finish"
            onClick={() => setAddLesson(false)}
          >
            X
          </button>
          <div className="modal-content ">
            <h2 className="text-center text-2xl font-medium text-gray-800">
              Add lesson time
            </h2>

            <input
              placeholder="Add time"
              class="input-style"
              type="text"
              onChange={(e) => setAddTime(e.target.value)}
            />

            <input
              placeholder="Add course"
              class="input-style"
              type="text"
              onChange={(e) => setAddCourse(e.target.value)}
            />

            <button className="edit-save" onClick={addLessonForApi}>
              <span class="transition"></span>
              <span class="gradient"></span>
              <span class="label">Save</span>
            </button>
          </div>
        </div>
      ) : (
        ""
      )}

      {isOpenForEdit ? (
        <div className="modal">
          <button
            className="cursor-pointer modal-finish"
            onClick={() => setIsOpenForEdit(false)}
          >
            X
          </button>
          <div className="modal-content ">
            <h2 className="text-center text-2xl font-medium text-gray-800">
              Edit lesson time
            </h2>

            <input
              placeholder="Enter new time"
              class="input-style"
              type="text"
              onChange={(e) => setNewTime(e.target.value)}
            />

            <input
              placeholder="Enter new course name"
              class="input-style"
              type="text"
              onChange={(e) => setNewCourse(e.target.value)}
            />

            <button className="edit-save" onClick={editTime}>
              <span class="transition"></span>
              <span class="gradient"></span>
              <span class="label">Save</span>
            </button>
          </div>
        </div>
      ) : (
        ""
      )}

      <div className="statistic pt-[50px] flex items-start gap-[40px]">
        <div>
          <div className="revenue p-6 rounded-[15px] ">
            <h1 className="font-medium text-[18px] pb-5">Monthly Revenue</h1>
            <RevenueChart />
          </div>

          <div className="statistic-paid w-[800px] mt-[30px] p-6 rounded-[15px]">
            <h1 className="font-medium text-[18px] pb-5">Payment Status</h1>

            <div className="flex justify-center">
              <PaymetRevenue
                pendingStudents={pendingStudents}
                paidStudents={paidStudents}
              />
            </div>
          </div>
        </div>

        <TodayPlan
          editStudent={editStudent}
          addLessonNew={addLessonNew}
          deleteLesson={deleteLesson}
        />
      </div>

      <Students  />
    </div>
  );
};

export default Dashboard;
