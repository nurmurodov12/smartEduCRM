import React from "react";

const Student = ({
  name,
  course,
  phoneNumber,
  payment,
  deletestudent,
  id,
  editStudent,
}) => {
  
  return (
    <div className="student-card ">
      <h2 className="student-name">{name}</h2>

      <p className="name-course">{course}</p>
      <p className="phone-number">{[phoneNumber]}</p>
      <div className="statuses">

        {payment === "completed" ? (
          <div className="paid-status ">
            <p>Paid</p>
          </div>
        ) : <div className="pending-status">Pending</div>
        
        }
      </div>

      <div className="actions">
        <button
          className="cursor-pointer btn-1"
          onClick={() => editStudent(id)}
        >
          {" "}
          <i class="fa-solid fa-pencil "></i>
        </button>
        <button className="btn-2" onClick={() => deletestudent(id)}>
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>

      
    </div>
  );
};

export default Student;
