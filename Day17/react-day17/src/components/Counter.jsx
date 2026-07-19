import { useReducer } from "react";

const Counter = () => {
  const countReducer = (state, action) => {
    switch (action) {
      case "I":
        return state + 1;

      case "D":
        return state - 1;

      case "R":
        return 0;

      default:
        return state;
    }
  };

  const [count, dispatch] = useReducer(countReducer, 0);
  return (
    <div>
      <h1>Counter App</h1>

      <h3>Count: {count}</h3>

      <button onClick={() => dispatch("I")}>Increment</button>
      <button onClick={() => dispatch("D")}>Decrement</button>
      <button onClick={() => dispatch("R")}>Reset</button>
    </div>
  );
};

export default Counter;
