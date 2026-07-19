import Comp1 from "./components/Comp1";
import { createContext } from "react";

// function App() {
//   return (
//     <div style={{ boxShadow: "0px 0px 5px blue", padding: "30px" }}>
//       <Comp1 name="Aditi" address="Gwalior" age={20} />
//     </div>
//   );
// }

export const userContext = createContext();

function App() {
  let userData = {
    name: "Aditiii",
    age: 21,
    address: "Gwalior",
  };

  return (
    <userContext.Provider value={userData}>
      <Comp1 />
    </userContext.Provider>
  );
}

export default App;
