import { Component } from "react";

class Mounting extends Component {
  constructor(props) {
    super(props);

    console.log("1. Constuctor");

    this.state = {
      name: "Aditii",
    };
  }
  static getDerivedFromState(props, state) {
    console.log("2. getDerivedFromState");
    return null;
  }

  componentDidMount() {
    console.log("4. ComponentDidMount");
  }

  render() {
    console.log("3. Render");

    return (
      <>
        <h1>Mounting Phases</h1>
        <p>{this.state.name}</p>
      </>
    );
  }
}
export default Mounting;
