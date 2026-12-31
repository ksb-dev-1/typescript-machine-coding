import { useState, memo, useMemo, useCallback } from "react";

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     // setCount(count + 1);
//     // setCount(count + 1);

//     // Important: Calling a state setter with the same value (using Object.is comparison) generally allows React to skip the update.
//     setCount(0);
//     setCount(0);

//     console.log(count);
//   }

//   console.log("Counter rendered:", count);

//   return <button onClick={handleClick}>{count}</button>;
// }

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 1);
//     console.log(count);

//     setCount(count + 1);
//     console.log(count);
//   }

//   console.log("Counter rendered:", count);

//   return <button onClick={handleClick}>{count}</button>;
// }

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount((prev) => prev + 1);
//     setCount((prev) => prev + 1);
//     console.log(count);
//   }

//   console.log("Counter rendered:", count);

//   return <button onClick={handleClick}>{count}</button>;
// }

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 5);
//     setCount((prev) => prev + 2);
//     console.log(count);
//   }

//   console.log("Counter rendered:", count);

//   return <button onClick={handleClick}>{count}</button>;
// }

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 5);
//     setCount((prev) => prev + 2);
//     setCount(count + 3);
//     console.log(count);
//   }

//   console.log("Counter rendered:", count);

//   return <button onClick={handleClick}>{count}</button>;
// }

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   function handleClick() {
//     setCount(count + 1);
//     console.log(count);
//   }

//   console.log("Parent rendered", count);

//   return (
//     <>
//       <button onClick={handleClick}>Increase Parent: {count}</button>
//       <Child />
//     </>
//   );
// }

// function Child() {
//   console.log("Child rendered");

//   return <h2>Hello Child</h2>;
// }

// const Child = memo(function Child() {
//   console.log("Child rendered");

//   return <h2>Hello Child</h2>;
// });

// -----------------------------------------------------------------

// export function Counter1() {
//   const [name, setName] = useState("John");

//   function toggleName() {
//     if (name === "John") {
//       setName("David");
//     } else {
//       setName("John");
//     }
//   }

//   console.log("Parent rendered");

//   return (
//     <>
//       <button onClick={toggleName}>Change name</button>
//       <Child name={name} />
//     </>
//   );
// }

// function Child({ name }: { name: string }) {
//   console.log("Child rendered");

//   return <h2>Hello {name}</h2>;
// }

// const Child = memo(function Child({ name }: { name: string }) {
//   console.log("Child rendered");

//   return <h2>Hello {name}</h2>;
// });

// -----------------------------------------------------------------

// export function Counter1() {
//   const [count, setCount] = useState(0);

//   // const user = { name: "John" };
//   const user = useMemo(() => ({ name: "John" }), []);

//   return (
//     <>
//       <button onClick={() => setCount(count + 1)}>{count}</button>
//       <Child user={user} />
//     </>
//   );
// }

// const Child = memo(function Child({ user }: { user: { name: string } }) {
//   console.log("Child rendered");
//   return <h2>{user.name}</h2>;
// });

// -----------------------------------------------------------------

export function Counter1() {
  const [count, setCount] = useState<number>(0);

  // function handleClick() {
  //   console.log("Child button clicked", count);
  // }

  const handleClick = useCallback((): void => {
    console.log("Child button clicked", count);
  }, []);

  // const handleClick = useCallback((): void => {
  //   console.log("Child button clicked", count);
  // }, [count]);

  console.log("Parent rendered");

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increase: {count}</button>
      <Child onClick={handleClick} />
    </>
  );
}

function Child({ onClick }: { onClick: () => void }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Click me</button>;
}

// const Child = memo(function Child({ onClick }: { onClick: () => void }) {
//   console.log("Child rendered");

//   return <button onClick={onClick}>Click me</button>;
// });
