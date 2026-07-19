import Comp3 from "./Comp3";

// function Comp2(props) {
//   return (
//     <div style={{ boxShadow: "0px 0px 5px blue", padding: "30px" }}>
//       <h1>Component Two</h1>
//       <Comp3 name={props.name} address={props.address} age={props.age} />
//     </div>
//   );
// }

function Comp2() {
  return (
    <div style={{ boxShadow: "0px 0px 5px pink", padding: "30px" }}>
      <h1>Component Two</h1>
      <Comp3 />
    </div>
  );
}
export default Comp2;
