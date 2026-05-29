import { useEffect, useState } from "react";
import "./time.css";

const Time = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timeoutId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timeoutId);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const [timeDigits, amPm] = formattedTime.split(" ");

  const formattedDate = currentTime.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (
    <section className="time-card top-card">
      <h3 className="time">
        {timeDigits} <span>{amPm}</span>
      </h3>

      <p className="date">{formattedDate}</p>
    </section>
  );
};

export default Time;
