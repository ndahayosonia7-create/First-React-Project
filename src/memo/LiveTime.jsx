import { memo, useEffect, useState } from "react";

const StaticClockInfo = memo(function StaticClockInfo() {
  return (
    <div>
      <p className="exercise-number">Question 25</p>
      <h2>Live time</h2>
      <p>This clock updates every second. This description stays unchanged.</p>
    </div>
  );
});

const LiveTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="demo-card live-time">
      <StaticClockInfo />
      <time>{time.toLocaleTimeString()}</time>
    </section>
  );
};

export default LiveTime;
