import { Component } from "react";

class IPLScoreboard extends Component {
  constructor() {
    super();

    this.state = {
      runs: 0,
      wickets: 0,
    };
  }

  addRuns = (run) => {
    this.setState({
      runs: this.state.runs + run,
    });
  };
  addWickets = () => {
    if (this.state.wickets < 10) {
      this.setState({
        wickets: this.state.wickets + 1,
      });
    } else {
      alert("ALL OUT");
    }
  };
  reset = () => {
    this.setState({
      runs: 0,
      wickets: 0,
    });
  };
  render() {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-600 via-indigo-800 to-purple-900 flex justify-center items-center p-5">
        <div className="bg-white/70 rounded-3xl shadow-2xl p-8 w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-indigo-700 mb-4">
            🏏 IPL Scoreboard 🏏
          </h1>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-green-100 rounded-xl p-5">
              <h2 className="text-gray-600 font-bold text-lg">RUNS</h2>
              <p className="text-3xl font-bold text-green-700">
                {this.state.runs}
              </p>
            </div>

            <div className="bg-red-200 rounded-xl p-5">
              <h2 className="text-gray-600 font-bold text-lg">WICKETS</h2>
              <p className="text-3xl font-bold text-red-600">
                {this.state.wickets} / 10
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button
              className="bg-blue-400 hover:bg-blue-500 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addRuns(1);
              }}
            >
              +1
            </button>
            <button
              className="bg-blue-400 hover:bg-blue-500 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addRuns(2);
              }}
            >
              +2
            </button>
            <button
              className="bg-blue-400 hover:bg-blue-500 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addRuns(3);
              }}
            >
              +3
            </button>
            <button
              className="bg-blue-400 hover:bg-blue-500 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addRuns(4);
              }}
            >
              +4
            </button>
            <button
              className="bg-blue-400 hover:bg-blue-500 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addRuns(6);
              }}
            >
              +6
            </button>
            <button
              className="bg-red-600 hover:bg-red-700 py-3 text-white font-bold rounded-lg text-lg"
              onClick={() => {
                this.addWickets(1);
              }}
            >
              OUT
            </button>
          </div>
          <button
            className="w-full mt-6 bg-gray-600 hover:bg-gray-900 font-bold py-4 rounded-lg text-white"
            onClick={this.reset}
          >
            RESET SCORE
          </button>
        </div>
      </div>
    );
  }
}
export default IPLScoreboard;
