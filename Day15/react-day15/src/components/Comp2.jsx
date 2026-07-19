import { useRef } from "react";

const Comp2 = () => {
  const headingRef = useRef();
  const inputRef = useRef();

  const addStyle = () => {
    console.log(headingRef.current);
    headingRef.current.style.cssText =
      "color: blue; border: 2px solid black; width: 450px; text-align:center; text-shadow:0px 0px 2px skyblue";
  };
  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(inputRef.current.value);

    if (inputRef.current.value.trim().length === 0) {
      alert("UserName is Required");
      return;
    }
    alert("Form Submitted");
  };

  return (
    <>
      <h1 ref={headingRef} onClick={addStyle}>
        Component With UseRef
      </h1>
      <form onSubmit={submitHandler}>
        {" "}
        <input type="text" placeholder="Enter UserName" ref={inputRef} />
        <button>Submit</button>
      </form>
    </>
  );
};
export default Comp2;
