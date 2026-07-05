import "./card.css";
import reactImg from "../assets/react2.png";

const Card1 = () => {
  return (
    <div id="card">
    {/* USING IMAGE URL FROM CHROME*/}
      <img src="https://reactnative.dev/img/logo-share.png" alt="Loading..." />

      {/* BY DOWNLOADING IMAGE IN PUBLIC FOLDER AND TAKING IT'S PATH IN SRC... */}
      <img src="./react1.png" alt="Loading..." />

      {/* BY DOWNLOADING IMAGE IN SRC/ASSETS/REACT2 AND THEN STORING IT IN A VARIABLE(reactImg) AND THEN IMPORT IT FROM THAT ASSETS PATH AND THEN USING THE VARIABLE IN img src..... */}
      <img src= {reactImg} alt="Loading..." />

      <h1>React Js</h1>
      <p>
        React Js is an open source javascript library used for building dynamic
        interactive user interfaces(UIs) for web application. Developed by Meta,
        it manages the visual "view layer" of application by allowing developers
        to build fast,scalable and responsive front-end experience.
      </p>
    </div>
  );
};
export default Card1;
