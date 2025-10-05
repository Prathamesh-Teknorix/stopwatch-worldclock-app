import React from "react";
import { Typography } from "antd";
import StopwatchTimer from "../components/StopwatchTimer";
import LapList from "../components/LapList";

const { Title } = Typography;

const StopwatchPage: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Title level={2}>Stopwatch</Title>
      <StopwatchTimer />
      <LapList />
    </div>
  );
};

export default StopwatchPage;
