//named import
// import {Comp1 , a} from "./components/Comp1"

//default import
import Comp1 from "./components/Comp1";
import Comp2 from "./components/Comp2";
import Comp3 from "./components/Comp3";
import Comp4 from "./components/Comp4";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      {/* <Comp1 /> */}
      <Comp2 />
      <Comp3 />
      <Comp4 />
    </div>
  );
}
export default App;
