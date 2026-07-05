import "./card.css";

const Card2 = (props) => {
  return (
    <div id="card">
      <img src={props.pic} alt="Loading..." />
      <h1>{props.name}</h1>
      <p> {props.description}</p>
    </div>
  );
};
export default Card2;
