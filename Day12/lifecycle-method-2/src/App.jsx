import { Component } from "react";
import Unmounting from "./components/Unmounting";

class App extends Component {
  constructor() {
    super();

    this.state = {
      display: true,
    };
  }

  render() {
    return (
      <div>
        <button onClick={() => this.setState({ display: !this.state.display })}>
          {this.state.display ? "Unmount" : "Mount"}
        </button>
        {this.state.display && <Unmounting />}
      </div>
    );
  }
}

export default App;
