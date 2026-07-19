import { Component } from "react";

class Unmounting extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
    };
    console.log("Constructor Called");
  }
  startTimer = () => {
    this.timer = setInterval(() => {
      this.setState({ count: this.state.count + 1 });
    }, 1000);
  };

  stopTimer = () => {
    clearInterval(this.timer);
  };
  resetTimer = () => {
    clearInterval(this.timer);
    this.setState({ count: 0 });
  };

  componentWillUnmount() {
    console.log("ComponentWillUnmount");
  }
  render() {
    console.log("Render Called");
    return (
      <>
        <h1>Unmounting Phase</h1>

        <h3> Count: {this.state.count}</h3>
        <button onClick={this.startTimer}>Start</button>
        <button onClick={this.stopTimer}>Stop</button>
        <button onClick={this.resetTimer}>Reset</button>
      </>
    );
  }
}

export default Unmounting;
