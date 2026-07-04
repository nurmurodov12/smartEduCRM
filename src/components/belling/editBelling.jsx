import React, { useEffect, useState } from "react";

const EditBelling = ({ editModal, setEditModal, idForEdit }) => {
  const [students, setStudents] = useState([]);

  console.log(idForEdit);

  const [editPaymentStudentId, setEditPaymentStudentId] = useState("");

  console.log(editPaymentStudentId);
  
  const [editPaymentAmount, setEditPaymentAmount] = useState("");
  const [editPaymentMonth, setEditPaymentMonth] = useState("");
  const [editPaymentStatus, setEditPaymentStatus] = useState("");

  useEffect(() => {
    async function resJson() {
      const responseForStudents = await fetch("http://localhost:3000/students");
      const responseForStudentsJson = await responseForStudents.json();

      setStudents(responseForStudentsJson);
    }

    resJson();
  }, []);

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

  const today = new Date().toISOString().split("T")[0];

  async function editSubmit() {
    if (
      editPaymentStudentId.length > 0 &&
      editPaymentAmount.length > 0 &&
      editPaymentMonth.length > 0 &&
      editPaymentStatus.length > 0
    ) {
      const objForEdit = {
        student_id: editPaymentStudentId,
        amount: editPaymentAmount,
        date: today,
        month: editPaymentMonth,
        status: editPaymentStatus,
      };

      await fetch(`http://localhost:3000/payments/${idForEdit}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(objForEdit),
      });
    } else {
      alert("Something wrong or fill all form please");
    }
  }

  return (
    <div>
      {editModal ? (
        <div className="modal">
          <div className="add-new-modal">
            <div className="flex justify-between">
              <h1 className="text-[23px] font-[700]">Edit Payment</h1>

              <button className="close-btn" onClick={() => setEditModal(false)}>
                <i class="fa-solid fa-x"></i>
              </button>
            </div>

            <div className="flex flex-col">
              <label>
                Select student
                <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
              </label>

              <select
                className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium outline-none focus:border-sky-500 focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer w-full max-w-xs my-4 relative"
                onChange={(e) => setEditPaymentStudentId(e.target.value)}
              >
                {students.map((val) => {
                  return (
                    <option key={val.id} value={val.id}>
                      {val.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="flex flex-col ">
              <div className="for-input flex flex-col gap-2 ">
                <label>
                  Enter amount
                  <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
                </label>

                <input
                  type="number"
                  onChange={(e) => setEditPaymentAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="pt-5 flex flex-col">
              <label>
                Select month
                <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
              </label>

              <select
                className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium outline-none focus:border-sky-500 focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer w-full max-w-xs my-4 relative"
                onChange={(e) => setEditPaymentMonth(e.target.value)}
              >
                {month.map((val) => {
                  return (
                    <option key={val} value={val}>
                      {val}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="pt-5">
              <label>
                Select status
                <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
              </label>

              <div className="flex  pt-2.5 gap-4.5">
                <div className="flex gap-2 items-center">
                  <label for={"paid"}>Paid</label>
                  <input
                    type="radio"
                    id="paid"
                    value="completed"
                    name="status"
                    onChange={(e) => setEditPaymentStatus(e.target.value)}
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <label for="pending">Pending</label>
                  <input
                    type="radio"
                    value="pending"
                    id="pending"
                    name="status"
                    onChange={(e) => setEditPaymentStatus(e.target.value)}
                  />
                </div>
              </div>

              <button className="save mt-7" onClick={editSubmit}>
                Save payment
              </button>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default EditBelling;
