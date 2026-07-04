import React, { useEffect, useState } from "react";

import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const COLORS = ["#10b981", "#ef4444"];
const PaymetRevenue = ({ pendingStudents, paidStudents }) => {
  const data = [
    { name: "Paid", value: paidStudents.length },
    { name: "Pending", value: pendingStudents.length},
  ];
  return (
    <PieChart width={400} height={300}>
      <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100}>
        {data.map((entry, index) => {
          return <Cell key={index} fill={COLORS[index]} />;
        })}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default PaymetRevenue;
