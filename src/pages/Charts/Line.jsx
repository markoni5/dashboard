import React from "react";
import { LineChart } from "../../components";
import Header from "../../components/Header";

function Line() {
  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 dark:bg-secondary-dark-bg bg-white rounded-3xl">
      <Header category="Inflation" title="Chart" />
      <div className="w-full">
        <LineChart />
      </div>
    </div>
  );
}

export default Line;
