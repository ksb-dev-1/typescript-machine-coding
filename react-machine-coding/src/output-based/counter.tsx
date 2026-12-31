import { useState, useEffect } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  // useEffect(() => {
  //   console.log("Effect executed", count);
  // });

  // useEffect(() => {
  //   console.log("Effect executed", count);
  // }, []);

  // useEffect(() => {
  //   console.log("Effect executed", count);
  // }, [count]);

  useEffect(() => {
    console.log("Effect executed", count);

    return () => {
      console.log("Cleanup executed", count);
    };
  }, [count]);

  console.log("Counter rendered:", count);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
