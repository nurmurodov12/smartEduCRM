import React, { useEffect, useState } from "react";
import "./belling.css";
import BellingDetail from "./bellingDetail";
import AddBelling from "./addBelling";
import EditBelling from "./editBelling";

const Belling = () => {
  const [students, setStudents] = useState([]);
  const [payments, setPayments] = useState([]);
  
  const [paidedPaymentStudents, setPaidedPaymentStudents] = useState(0)
  const [pendingPaymentStudents, setPendingPaymentStudents] = useState(0)

  const [idForEdit, setIdForEdit] = useState("")

  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);

  useEffect(() => {
    async function resJson() {
      const responseForStudents = await fetch("http://localhost:3000/students");
      const responseForStudentsJson = await responseForStudents.json();

      const responseForPayments = await fetch("http://localhost:3000/payments");
      const responseForPaymentsJson = await responseForPayments.json();

      setStudents(responseForStudentsJson);
      setPayments(responseForPaymentsJson);
    }

    resJson();
  }, []);

  useEffect(() => {

    const paiedStudents = payments.filter((val) => {
      return val.status === "completed"
    })

    const pendingStudents = payments.filter((val) => {
      return val.status === "pending"
    })



    const paiedStudentsPayment = paiedStudents.reduce((acc, val) => {
      return acc + Number.parseInt(val.amount)
    }, 0)

    const pendingStudentsPayment = pendingStudents.reduce((acc, val) => {
      return acc + Number.parseInt(val.amount)
    }, 0)
    

    setPaidedPaymentStudents(paiedStudentsPayment)
    setPendingPaymentStudents(pendingStudentsPayment)
  }, [payments]);
  

  const month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function deletePayment(id) {
    fetch(`http://localhost:3000/payments/${id}`, {
      method: "DELETE",
    });
  }

  function editPayment(id) {
   setIdForEdit(id) 
  }

  return (
    <div className="p-8 bg-[#F8F9FA]">
      <div>
        <div className="flex items-center gap-2">
          <i class="fa-regular fa-credit-card text-3xl text-blue-800"></i>
          <h1 className="text-3xl font-bold">Billing</h1>
        </div>

        <p className="text-gray-700 pt-2">
          Track payments and financial transactions
        </p>
      </div>

      <div className="statistic-parent pt-[35px] flex gap-[23px]">
        <div className="w-[410px] p-[22px]  bg-[#00B04A] rounded-[15px]">
          <div className="flex items-center text-white gap-2">
            {" "}
            <i class="fa-solid fa-dollar-sign"></i>
            <p className="font-medium">Total Revenue</p>
          </div>

          <h1 className="text-3xl pt-3 font-bold text-white">${paidedPaymentStudents}</h1>

          <div className="flex items-center gap-2 pt-3 text-[#FFFFFF] ">
            <i class="fa-solid fa-chart-line"></i>
            <p>+12% from last month</p>
          </div>
        </div>

        <div className="w-[410px] p-[22px]  bg-[#FA5400] rounded-[15px]">
          <div className="flex items-center text-white gap-2">
            {" "}
            <i class="fa-regular fa-clock"></i>
            <p className="font-medium">Pending</p>
          </div>

          <h1 className="text-3xl pt-3 font-bold text-white">${pendingPaymentStudents}</h1>

          <div className="flex items-center gap-2 pt-3 text-[#FFFFFF] ">
            <p>Awaiting payment</p>
          </div>
        </div>

        <div className="w-[410px] p-[22px]  bg-[#554DFF] rounded-[15px]">
          <div className="flex items-center text-white gap-2">
            {" "}
            <i class="fa-regular fa-credit-card "></i>
            <p className="font-medium">Transactions</p>
          </div>

          <h1 className="text-3xl pt-3 font-bold text-white">{payments.length}</h1>

          <div className="flex items-center gap-2 pt-3 text-[#FFFFFF] ">
            <p>This month</p>
          </div>
        </div>
      </div>

      <div className=" belling-container w-[100%] h-400px bg-white mt-[33px] rounded-[13px]">
        <div className="p-5 flex justify-between ">
          <h2 className="font-bold text-[18px]">Recent Transactions</h2>

          <button className="add-button" onClick={() => setAddModal(true)}>
            + Add New Payment
          </button>
        </div>

        <div className="bg-[#F8F9FA] px-6 py-4 grid grid-cols-6 border-t-[1px] border-[#E9EEF4] border-b-[1px]">
          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Student</p>
          </div>

          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Course</p>
          </div>

          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Amount</p>
          </div>

          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Date</p>
          </div>

          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Status</p>
          </div>
          <div>
            <p className="text-[#18427C] text-[14px] font-medium">Actions</p>
          </div>
        </div>

        <div id="student-billing-container">
          {payments.map((payment) => {
            const student = students.find((item) => {
              return payment.student_id === item.id;
            });

            return (
              <BellingDetail
                key={payment.id}
                id={payment.id}
                name={student?.name}
                course={student?.course}
                amount={payment.amount}
                date={payment.date}
                status={payment.status}
                deletePayment={deletePayment}
                editPayment={editPayment}
                setEditModal={setEditModal}
              />
            );
          })}
        </div>
      </div>

      <AddBelling addModal={addModal} setAddModal={setAddModal} />

      <EditBelling editModal={editModal} setEditModal={setEditModal} idForEdit={idForEdit}/>
    </div>
  );
};

export default Belling;
