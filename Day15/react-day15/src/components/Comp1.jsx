function Comp1() {
  const submitHandler = (e) => {
    e.preventDefault();
    let inp = document.querySelector("#u-n").value.trim();

    if (inp.length === 0) {
      alert("Username is Required");
      return;
    }
    alert("Form Submitted");
  };

  const changeColor = () => {
    let headingElm = document.querySelector("#heading");
    headingElm.style.cssText =
      "color: blue; border: 2px solid black; width: 450px; text-align:center; text-shadow:0px 0px 2px skyblue";
  };
  return (
    <>
      <h1 id="heading" onClick={changeColor}>
        Component Without UseRef
      </h1>

      <form onSubmit={submitHandler}>
        {" "}
        <input type="text" placeholder="Enter UserName" id="u-n" />
        <button>Submit</button>
      </form>
    </>
  );
}
export default Comp1;
