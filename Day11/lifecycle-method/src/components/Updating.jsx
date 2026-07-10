import { Component } from "react";

class Updating extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
    console.log("a. Constructor Called");
  }
  static getDerivedStateFromProps(props, state) {
    console.log("1. getDerivedStateFromProps Called");
    return null;
  }

  shouldComponentUpdate() {
    console.log("2. shouldComponentUpdate called");
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log(prevProps);
    console.log(prevState);
    console.log("4. getSnapshotBeforeUpdate Called");
    return "Snapshot Data returned";
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log(prevProps);
    console.log(prevState);
    console.log(snapshot);
    console.log("5. componentDidUpdate Called");
  }

  render() {
    console.log("3. Render");

    return (
      <>
        <h1>Updating Phase</h1>
        <p>
          <b>Name: </b>
          {this.props.name}
        </p>
        <p>
          <b>Age: </b>
          {this.props.age}
        </p>

        <p>
          <b>Address: </b>
          {this.props.address}
        </p>

        <h3>Count: {this.state.count}</h3>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </>
    );
  }
}

export default Updating;
