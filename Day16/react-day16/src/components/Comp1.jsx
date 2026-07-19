import Comp2 from "./Comp2";

// function Comp1(props) {
//   return (
//     <div style={{ boxShadow: "0px 0px 5px blue", padding: "30px" }}>
//       <h1>Component One</h1>
//       <Comp2 name={props.name} age={props.age} address={props.address} />
//     </div>
//   );
// }

function Comp1() {
  return (
    <div style={{ boxShadow: "0px 0px 5px pink", padding: "30px" }}>
      <h1>Component One</h1>
      <Comp2 />
    </div>
  );
}

export default Comp1;
