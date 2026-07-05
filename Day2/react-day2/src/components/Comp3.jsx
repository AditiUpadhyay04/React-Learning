//INTERNAL CSS

const Comp3 = () => {
  let boxStyle = {
    main: {
      border: "3px solid green",
      width: " 350px",
      textAlign: "centre",
      padding: "10px",
      borderRadius: "15px",
    },
    heading: {
      color: "black",
    },
    para: {
      color: "red",
    },
  };

  return (
    <div style={boxStyle.main}>
      <h1 style={boxStyle.heading}> Higher Order Function</h1>
      <p style={boxStyle.para}>
        {" "}
        A Higher Order Function ia any function that eother takes one or more
        functoons as arguments , returns a function as its result , or both.
      </p>
    </div>
  );
};
export default Comp3;
