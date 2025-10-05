import React, { useEffect } from "react";
import { Button, Space } from "antd";
import { useStopwatchStore, formatTime } from "../store/stopwatchStore";

const StopwatchTimer: React.FC = () => {
  const { time, running, start, pause, reset, incrementTime, addLap } =
    useStopwatchStore();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (running) {
      interval = setInterval(() => {
        incrementTime(10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [running, incrementTime]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1 style={{ fontSize: "48px" }}>{formatTime(time)}</h1>
      <Space>
        <Button type="primary" onClick={running ? pause : start}>
          {running ? "Pause" : "Start"}
        </Button>
        <Button onClick={addLap} disabled={!running}>
          Lap
        </Button>
        <Button danger onClick={reset}>
          Reset
        </Button>
      </Space>
    </div>
  );
};

export default StopwatchTimer;
