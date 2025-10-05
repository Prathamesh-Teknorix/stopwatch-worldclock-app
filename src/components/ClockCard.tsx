import React, { useEffect, useState } from "react";
import { Card } from "antd";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import type { Clock } from "../store/clockStore";

dayjs.extend(utc);
dayjs.extend(timezone);

interface Props {
  clock: Clock;
}

const ClockCard: React.FC<Props> = ({ clock }) => {
  const [time, setTime] = useState(dayjs().tz(clock.tz).format("HH:mm:ss"));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(dayjs().tz(clock.tz).format("HH:mm:ss"));
    }, 1000);

    return () => clearInterval(interval);
  }, [clock.tz]);

  return (
    <Card title={clock.country} style={{ width: 200, margin: "10px" }}>
      <p style={{ fontSize: "24px", textAlign: "center" }}>{time}</p>
    </Card>
  );
};

export default ClockCard;
