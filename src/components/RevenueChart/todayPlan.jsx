import React, { useEffect, useState } from "react";
import "./today.css";

const TodayPlan = ({ editStudent, addLessonNew,deleteLesson }) => {
  // console.log(editStudent);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dataJson = async () => {
      setLoading(true);
      const response = await fetch("http://localhost:3000/todayPlan");
      const resJson = await response.json();

      setData(resJson);
      setLoading(false);
    };

    dataJson();
  }, []);

  return (
    <div className="today w-[350px] rounded-2xl  h-auto px-[20px] py-[20px] ">
      <div className="flex items-center gap-3">
        <i class="fa-regular fa-calendar-minus text-[22px] text-gray-500"></i>
        <p className="font-medium text-[18px]">Today's Schedule</p>

        <div className="">
          <button
            className=" new-lesson cursor-pointer border rounded-[8px] px-2 border-gray-600 text-[17px]"
            onClick={addLessonNew}
          >
            New lesson
          </button>
        </div>
      </div>

      <div className="lesson-plan pt-[15px] pl-2">
        {loading ? <h1>Loading...</h1> : ""}
        {data.map((val) => {
          return (
            <div 
              key={val.id}
              className="flex w-[300px] rounded-[9px] bg-green-100 mb-[10px] h-[45px] flex gap-[15px] items-center pl-3 text-green-700 border-[1px] border-green-400"
            >
              <div className="time">
                <p className="font-medium"> {val.time}</p>
              </div>

              <div className="course-name font-medium w-[150px]">{val.course_name}</div>

              <button
                className="cursor-pointer "
                onClick={() => editStudent(val.id)}
              >
                <i class="fa-solid fa-pen-to-square"></i>
              </button>

              <button className="cursor-pointer" onClick={() => deleteLesson(val.id)}>
                <i class="fa-solid fa-trash-can "></i>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TodayPlan;
