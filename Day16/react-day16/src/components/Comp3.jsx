// function Comp3(props) {
//   return (
//     <div style={{ boxShadow: "0px 0px 5px blue", padding: "30px" }}>
//       <h1>Component Three</h1>
//       <p>
//         <strong>Name: </strong>
//         {props.name}
//       </p>
//       <p>
//         <strong>Address: </strong>
//         {props.address}
//       </p>
//       <p>
//         <strong>Age: </strong>
//         {props.age}
//       </p>
//     </div>
//   );
// }
import { userContext } from "../App";
import { useContext } from "react";

function Comp3() {
  let data = useContext(userContext);

  return (
    <div style={{ boxShadow: "0px 0px 5px pink", padding: "30px" }}>
      <h1>Component Three</h1>
      <p>
        <strong>Name: </strong>
        {data.name}
      </p>

      <p>
        <strong>Address: </strong>
        {data.address}
      </p>

      <p>
        <strong>Age: </strong>
        {data.age}
      </p>
    </div>
  );
}
export default Comp3;
