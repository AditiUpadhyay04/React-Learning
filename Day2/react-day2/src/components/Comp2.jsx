//INLINE CSS
const Comp2 = () => {
  return (
    <div
      style={{
        border: "3px solid green",
        width: "350px",
        textAlign: "center",
        padding: "10px",
        borderRadius: " 15px",
      }}
    >
      <h1>Hoisting</h1>
      <p>
        Hoisting is a default behaviour in javascript where variable and
        function declaration are moved to the top of their containing scope
        dusring the compilation phase
      </p>
    </div>
  );
};
export default Comp2;
