import React, { useEffect, useState } from "react";

export default function Chrono() {
  const [count, setCout] = useState(0);
  const [start, setStart] = useState(true);

  useEffect(() => {
    let interval;
    if (start) {
      interval = setInterval(() => {
        setCout((preCount) => preCount + 1);
      }, 1000);
    }
    return () => {
      clearInterval(interval);
      console.log("compter arreté");
    };
  }, [start]);
  const toggleStart = () => {
    setStart(!start);
    
  };

  return (
    <div className="">
      <h1>Minuteur {count} </h1>
      <button onClick={() => setCout(count + 1)}>Incremente</button>
      <button onClick={() => toggleStart()}>Go/Stop</button>
    </div>
  );
}
