import React from "react";

const ScheduleDetail = ({
  id,
  time,
  courseName,
  teacher,
  room,
  studentCount,
}) => {

  
  return (
    <div className=" detail w-[1150px] h-auto bg-[#F4F7F9]  mt-3 rounded-[15px] flex ">
      <div className={`corner w-[4px] h-[auto] bg-[#A832FF] `}>

      </div>
      
      <div className="flex justify-between w-[1150px] items-center">
        <div className="p-5">
          <div className="flex items-center gap-3">
            <i class="fa-regular fa-clock"></i>
            <p className="font-medium">{time}</p>
          </div>

          <h1 className="text-[19px] font-bold pt-2.5 pb-2">{courseName}</h1>

          <div className="flex items-center gap-[26px]">
            <div className="flex items-center gap-1">
              <i class="fa-solid fa-user-graduate text-blue-800"></i>
              <p className="text-gray-800 text-[15px]">Prof .{teacher}</p>
            </div>

            <div className="flex items-center gap-1">
              <i class="fa-solid fa-thumbtack text-red-600"></i>
              <p className="text-gray-800 text-[15px]">{room}</p>
            </div>

            <div className="flex items-center gap-1">
              <i class="fa-solid fa-user-group text-gray-700"></i>
              <p className="text-gray-800 text-[15px]">
                {studentCount} students
              </p>
            </div>
          </div>
        </div>

        <div className="pr-[30px]">
          <button className="w-[120px] h-[40px] bg-[#4D38DF] rounded-[10px] font-medium text-white">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleDetail;
