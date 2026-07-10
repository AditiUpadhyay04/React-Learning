import { Component } from "react";
import Mounting from "./components/Mounting";
import Updating from "./components/Updating";

class App extends Component {
  render() {
    return (
      <div>
        {/* <Mounting />; */}
        <Updating name="Aditi" age="20" address="India" />
      </div>
    );
  }
}
export default App;
