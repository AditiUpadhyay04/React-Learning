import { useEffect, useState } from "react";

function Comp1() {
  const [count, setCount] = useState(0);
  const [bool, setBool] = useState(true);
  // UseEffect Without Dependency
  // useEffect(()=>{
  //     console.log("one");

  // });

  // UseEffect With Empty Array Dependency

  //  useEffect(()=>{
  //     console.log("Two");

  // },[]);

  //UseEffect with Dependency

  //  useEffect(()=>{
  //     console.log("Three");

  // },[count]);

  //  useEffect(()=>{
  //     console.log("Four");

  // },[bool]);

  useEffect(() => {
    console.log("Five");
  }, [count, bool]);

  return (
    <div>
      <h1>UseEffect Hook</h1>
      <p>Count:{count}</p>
      <button onClick={() => setCount(count + 2)}>Incr</button>

      <h3>{bool ? "yes" : "No"}</h3>
      <button onClick={() => setBool(!bool)}>Change Bool</button>
    </div>
  );
}

export default Comp1;
