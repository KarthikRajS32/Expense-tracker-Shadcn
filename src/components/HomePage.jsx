import React, { useEffect, useState } from "react";

const HomePage = () => {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  
  function startTime() {
    // if (!start) return;
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }

//   function stopTime() {
//     setCount(0);
//   }

  useEffect(() => {
if (start)
{
  startTime();
}
// else
// {
//   stopTime();
// }
    // startTime();
  });

  return (
    <div>
      <h1>{count}</h1>
      <div className="flex gap-4">
        <button
          className="text-lg font-bold border-2 border-gray-500"
          onClick={() => {
            setStart(true);
            startTime();
          }}
        >
          Start
        </button>
        <button
          className="text-lg font-bold border-2 border-gray-500"
          onClick={() => {
            setStart(false);
            //   stopTime();
          }}
        >
          Stop
        </button>
      </div>
    </div>
  );
};

export default HomePage;
