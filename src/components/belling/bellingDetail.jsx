import React from "react";

const BellingDetail = ({
  name,
  course,
  amount,
  date,
  status,
  deletePayment,
  editPayment,
  id,
  setEditModal
}) => {
  
  
  
  return (
    <div className="px-6 py-5 border-b-[1px] border-[#E9EEF4] grid grid-cols-6">
      <h2 className="font-medium text-[15px]">{name}</h2>
      <p className="font-normal text-gray-600 text-[14px] ">{course}</p>
      <p className="font-medium ">${amount}</p>
      <p className="text-gray-600 text-[16px]">{date}</p>

      {status?.toLowerCase() === "completed" ? (
        <div className="w-[90px] h-[25px] bg-green-200 flex items-center justify-center rounded-[14px]">
          <p className="text-[14px] text-green-900 font-medium">Completed</p>
        </div>
      ) : (
        <div className="w-[90px] h-[25px] bg-red-200 flex items-center justify-center rounded-[14px]">
          <p className="text-[14px] text-red-900 font-medium">Pending</p>
        </div>
      )}
      <div className="actions">
        <button className="cursor-pointer btn-1" onClick={() => {
          editPayment(id)
          setEditModal(true)
          }}>

          {" "}
          <i class="fa-solid fa-pencil "></i>
        </button>
        <button className="btn-2" onClick={() => {
          deletePayment(id)
          }}>
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  );
};

export default BellingDetail;
