import React, { useEffect, useState } from "react";

const AddBelling = ({ addModal, setAddModal }) => {
  const [students, setStudents] = useState([]);

  const [newPaymentStudentid, setNewPaymentStudentId] = useState("");
  const [newPaymentAmount, setNewPaymentAmount] = useState("");
  const [newPaymentMonth, setNewPaymentMonth] = useState("");
  const [newPaymentStatus, setNewPaymentStatus] = useState("");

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


  function submitNewPayment() {
    if (
      newPaymentAmount > 0 &&
      newPaymentMonth.length > 2 &&
      newPaymentStatus.length >= 4 &&
      newPaymentStudentid.length > 0
    ) {
      const newPaymentObj = {
        student_id: newPaymentStudentid,
        amount: newPaymentAmount,
        date: today.toISOString().split("T")[0],
        month: newPaymentMonth,
        status: newPaymentStatus,
      };

      fetch("http://localhost:3000/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPaymentObj),
      });
    } else {
      alert("Please fill every the inputs or fill the inputs correct");
    }
  }

  const today = new Date();

  useEffect(() => {
    async function resJson() {
      const responseForStudents = await fetch("http://localhost:3000/students");
      const responseForStudentsJson = await responseForStudents.json();

      setStudents(responseForStudentsJson);
    }

    resJson();
  }, []);

  return (
    <div>
      {addModal ? (
        <div className="modal">
          <div className="add-new-modal">
            <div className="flex justify-between items-center p-2">
              <h1 className="text-[23px] font-[700]">Add Payment</h1>
              <button className="close-btn" onClick={() => setAddModal(false)}>
                <i class="fa-solid fa-x"></i>
              </button>
            </div>

            <div>
              <div className="flex pb-5">
                <label>
                  Select student{" "}
                  <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
                </label>
                <select
                  className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium outline-none focus:border-sky-500 focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer w-full max-w-xs my-4 relative left-[-115px] top-4"
                  onChange={(e) => setNewPaymentStudentId(e.target.value)}
                >
                  {students.map((item) => {
                    return (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="for-input flex flex-col gap-2 ">
                <label id="amount">
                  Enter amount{" "}
                  <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  onChange={(e) => setNewPaymentAmount(e.target.value)}
                />
              </div>

              <div className="for-input flex flex-col pt-5">
                <label>
                  Select student{" "}
                  <i class="fa-regular fa-star text-[7px] relative bottom-1.5 text-orange-400"></i>
                </label>

                <select
                  className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium outline-none focus:border-sky-500 focus:ring-2 focus:ring-blue-200 transition-all cursor-pointer w-full max-w-xs my-3 relative top-4"
                  onChange={(e) => setNewPaymentMonth(e.target.value)}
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
                      onChange={(e) => setNewPaymentStatus(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-2 items-center">
                    <label for="pending">Pending</label>
                    <input
                      type="radio"
                      value="pending"
                      id="pending"
                      name="status"
                      onChange={(e) => setNewPaymentStatus(e.target.value)}
                    />
                  </div>
                </div>

                <button className="save mt-7" onClick={submitNewPayment}>
                  Save payment
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default AddBelling;
