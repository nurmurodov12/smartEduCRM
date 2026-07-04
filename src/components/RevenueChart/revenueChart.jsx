import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const RevenueChart = () => {
  const data = [
    { month: "Jan", revenue: 2000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 4000 },
    { month: "Apr", revenue: 5000 },
    { month: "May", revenue: 6000 },
    { month: "Jun", revenue: 7000 },
  ];

  return (
    <LineChart width={750} height={280} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="revenue" />
    </LineChart>
  );
};

export default RevenueChart;
