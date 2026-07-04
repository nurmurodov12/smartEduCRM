import React, { useEffect, useState } from "react";
import "./schedule.css";
import ScheduleDetail from "./scheduleDetail";

const Schedule = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const todayDay = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  useEffect(() => {
    async function resJson() {
      setLoading(true);
      const response = await fetch("http://localhost:3000/schedule");
      const resJson = await response.json();
      setData(resJson);

      setLoading(false);
    }
    resJson();
  }, []);


  return (
    <div className="p-7">
      <div className="schedule-title pb-[30px]">
        <div className="flex gap-2 items-center">
          <i class="fa-regular fa-calendar text-blue-600 text-3xl"></i>
          <h1 className="text-[30px] font-bold"> Schedule</h1>
        </div>

        <p className="text-gray-600">View and manage class schedules</p>
      </div>

      <div className="schedule-container max-w-[1200px] h-[auto] p-5 rounded-[10px]">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-2xl">Today's Classes</h1>
          <p className="text-gray-500 text-[14px]">{todayDay}</p>
        </div>

        <div className="pt-4">
          {data.map((val) => {
            return (
              <ScheduleDetail
                key={val.id}
                time={val.time}
                courseName={val.courseName}
                teacher={val.teacher}
                room={val.room}
                studentCount={val.studentCount}
                id={val.id}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
