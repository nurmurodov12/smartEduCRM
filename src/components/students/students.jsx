import React, { useEffect, useState } from "react";
import "./student.css";
import Student from "./student";
import { renderToReadableStream } from "react-dom/server";

const Students = () => {
  const [status, setStatus] = useState("all");

  const [data, setData] = useState([]);
  const [fakerData, setFakerData] = useState([]);
  const [fakerPayment, setFakerPayment] = useState([]);
  const [loading, setLoading] = useState(false);

  const [editStudentModal, setEditStudentModal] = useState(false);

  const [searchStudent, setSearchStudent] = useState("");

  const [addStudent, setAddStudent] = useState();

  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentCourse, setNewStudentCourse] = useState("");
  const [newStudentPhone, setNewStudentPhone] = useState("");
  const [newStudentTeacher, setNewStudentTeacher] = useState("");

  const [editStudentName, setEditStudentName] = useState("");
  const [editStudentCourse, setEditStudentCourse] = useState("");
  const [editStudentPhone, setEditStudentPhone] = useState("");
  const [editStudentTeacher, setEditStudentTeacher] = useState("");

  const [revenueChartPaid, setRevenueChartPaid] = useState([]);
  const [revenueChartPending, setRevenueChartPending] = useState([]);

  const [payments, setPayments] = useState([]);

  const [idForEdit, setIdForEdit] = useState("");

  useEffect(() => {
    async function resJson() {
      setLoading(true);
      const response = await fetch("http://localhost:3000/students");
      const resJson = await response.json();

      const responseForPayments = await fetch("http://localhost:3000/payments");
      const responseForPaymentsJson = await responseForPayments.json();

      setPayments(responseForPaymentsJson);
      setData(resJson);

      setFakerData(resJson);
      setLoading(false);
    }

    resJson();
  }, []);

  function searchStudents(e) {
    e.preventDefault();

    const searchedStudent = fakerData.filter((val) => {
      return val.name.toLowerCase().includes(searchStudent.toLowerCase());
    });
    setData(searchedStudent);
  }

  function addNewStudent(id) {
    setAddStudent(true);
  }

  async function submitNewStudent(e) {
    e.preventDefault();

    const addStudentObj = {
      name: newStudentName,
      teacher: newStudentTeacher,
      age: Math.floor(Math.random() * 45),
      phoneNumber: newStudentPhone,
      course: newStudentCourse,
    };

    if (
      /^[a-zA-Z ]{4,30}$/.test(newStudentName) &&
      /^[0-9+]{13}$/.test(newStudentPhone) &&
      /^[a-zA-Z ]{5,20}$/.test(newStudentCourse) &&
      /^[a-zA-Z ]{4,30}$/.test(newStudentTeacher)
    ) {
      fetch("http://localhost:3000/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(addStudentObj),
      });
    } else {
      alert("Xatoiltimos hamma formalarni tuldiring");
    }
  }

  useEffect(() => {
    let filteredData = fakerData;

    if (status.toLowerCase() === "completed") {
      filteredData = fakerData.filter((val) => {
        const payment = payments.find((item) => {
          return val.id === item.student_id
        })

        console.log(payment);
        return payment?.status === "completed"
      })
    }

  if (status.toLowerCase() === "pending") {
      filteredData = fakerData.filter((val) => {
        const payment = payments.find((item) => {
          return val.id === item.student_id
        })

        console.log(payment);
        return payment?.status === "pending"
        
        
      })
    }

    if (status == "all") {
      filteredData = fakerData.filter((val) => {
        return val.name;
      });
    }
    setData(filteredData);
  }, [status]);

  console.log(data);

  function deletestudent(id) {
    fetch(`http://localhost:3000/students/${id}`, {
      method: "DELETE",
    });
  }

  function editStudent(id) {
    setEditStudentModal(true);
    setIdForEdit(id);
  }

  function editStudentSubmit(e) {
    e.preventDefault();

    let editObj = {
      name: editStudentName,
      teacher: editStudentTeacher,
      age: Math.floor(Math.random() * 40),
      phoneNumber: editStudentPhone,
      course: editStudentCourse,
    };

    if (
      /^[a-zA-Z ]{4,30}$/.test(editStudentName) &&
      /^[0-9+]{13}$/.test(editStudentPhone) &&
      /^[a-zA-Z ]{5,20}$/.test(editStudentCourse) &&
      /^[a-zA-Z ]{4,30}$/.test(editStudentTeacher)
    ) {
      fetch(`http://localhost:3000/students/${idForEdit}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editObj),
      });
    } else {
      alert("Please all input fill");
    }
  }

  console
  
  return (
    <div className="students-container container">
      <div className="students-header w-[100%]">
        <div className="students-header-left ">
          <form
            className="border-2 flex gap-[10px] text-gray-500 w-[450px] p-[10px] border-gray-300 rounded-[10px]"
            onSubmit={searchStudents}
          >
            <button className="cursor-pointer">
              <i class="fa-solid fa-magnifying-glass font-light "></i>
            </button>
            <input
              type="text"
              placeholder="Search Students..."
              className="outline-0"
              onChange={(e) => setSearchStudent(e.target.value)}
            />
          </form>

          <div className="flex border-2 rounded-[10px] border-gray-300 h-[45px] items-center px-2">
            <p>Status:</p>
            <select
              className="filter-is-paid"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">All</option>
              <option value="completed">Paid</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <div>
          <button className="add-button" onClick={addNewStudent}>
            + Add New Student
          </button>
        </div>
      </div>

      <div className="infos">
        <p>Name</p>
        <p>Course</p>
        <p>Phone</p>
        <p>Status</p>
        <p>Actions</p>
      </div>

      <div className="students-container-api">
        {data.map((val) => {
          const payment = payments.find((item) => {
            return val.id === item.student_id;
          });

          return (
            <Student
              key={val.id}
              name={val.name}
              course={val.course}
              payment={payment?.status}
              phoneNumber={val.phoneNumber}
              id={val.id}
              deletestudent={deletestudent}
              editStudent={editStudent}
            />
          );
        })}
      </div>

      {editStudentModal ? (
        <div className="modal">
          <div className="modal-edit-content">
            <div className="edit-modal-title">
              <h1>Edit Student</h1>

              <button onClick={() => setEditStudentModal(false)}>
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form className="new-student-add-form">
              <div>
                <label>
                  Full Name <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  value={editStudentName}
                  onChange={(e) => setEditStudentName(e.target.value)}
                />
              </div>
              <div>
                <label>
                  Course <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="UI/UX design"
                  value={editStudentCourse}
                  onChange={(e) => setEditStudentCourse(e.target.value)}
                />
              </div>
              <div>
                <label>
                  Phone Number <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="+1 234-567-8901"
                  value={editStudentPhone}
                  onChange={(e) => setEditStudentPhone(e.target.value)}
                />
              </div>

              <div>
                <label>
                  Teacher Name<i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="Edit teacher name"
                  value={editStudentTeacher}
                  onChange={(e) => setEditStudentTeacher(e.target.value)}
                />
              </div>

              <div>
                <label>
                  Paymend Status <i class="fa-solid fa-star"></i>
                </label>

                <div className="status-select-container">
                  <div className="status-select">
                    <label for="paid" htmlFor="">
                      Paid
                    </label>
                    <input
                      type="radio"
                      id="paid"
                      name="status"
                      value={"paid"}
                      onChange={(e) => setEditStudentStatus(e.target.value)}
                    />
                  </div>

                  <div className="status-select">
                    <label for="pending">Pending</label>
                    <input
                      type="radio"
                      id="pending"
                      name="status"
                      value={"pending"}
                      onChange={(e) => setEditStudentStatus(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="save-form">
                <button className="save" onClick={editStudentSubmit}>
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        ""
      )}

      {addStudent ? (
        <div className="modal">
          <div className="add-new-modal">
            <div className="add-new-modal-title">
              <h1>Add New Student</h1>
              <button onClick={() => setAddStudent(false)}>
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form className="new-student-add-form">
              <div>
                <label>
                  Full Name <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                />
              </div>
              <div>
                <label>
                  Course <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="UI/UX design"
                  value={newStudentCourse}
                  onChange={(e) => setNewStudentCourse(e.target.value)}
                />
              </div>
              <div>
                <label>
                  Phone Number <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="+1 234-567-8901"
                  value={newStudentPhone}
                  onChange={(e) => setNewStudentPhone(e.target.value)}
                />
              </div>

              <div>
                <label>
                  Teacher Name <i class="fa-solid fa-star"></i>
                </label>
                <input
                  type="text"
                  placeholder="Enter teacher name"
                  value={newStudentTeacher}
                  onChange={(e) => setNewStudentTeacher(e.target.value)}
                />
              </div>
              <div></div>

              <div className="save-form">
                <button className="save" onClick={submitNewStudent}>
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default Students;
