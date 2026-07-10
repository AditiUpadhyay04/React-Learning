import { Component } from "react";

class ClassComp2 extends Component {
  render() {
    return (
      <div
        style={{
          border: "2px solid black",
          padding: "10px",
          textAlign: "center",
          width: "400px",
          borderRadius: "15px",
        }}
      >
        <img
          src={this.props.image}
          alt="Loading..."
          style={{ width: "100%" }}
        />
        <h1>{this.props.name}</h1>
        <p>{this.props.bio}</p>
        <a href={this.props.details} target="_blank">
          View Details...
        </a>
      </div>
    );
  }
}

export default ClassComp2;
