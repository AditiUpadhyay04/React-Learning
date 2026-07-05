import { useState } from "react";

const ChangeGreet = () => {
  const [greet, setGreet] = useState("Good Morning");

  const change = () => {
    setGreet("Good Night");
  };
 
  return (
    <>
      <h1>{greet}</h1>
      <button onClick={change}>Change Greet </button>
    </>
  );
};
export default ChangeGreet;
