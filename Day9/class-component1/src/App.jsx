import { Component } from "react";
import ClassComp1 from "./components/ClassComp1";
import ClassComp2 from "./components/ClassComp2";

import kholiImg from "./assets/kholi.jpg";
import dhoniImg from "./assets/dhoni.jpg"
import sachinImg from "./assets/sachin.jpg";

import IPLScoreBoard from "./components/IPLScoreBoard";

class App extends Component {
  render() {
    return (
      // <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      //   {/* <ClassComp1 /> */}
      //   <ClassComp2
      //     name="Virat Kohli"
      //     bio="Virat Kohli is an Indian international cricketer and the former all-format captain of the Indian national cricket team. He is a right-handed batter and occasional right-arm medium-pace bowler"
      //     image={kholiImg}
      //     details="https://en.wikipedia.org/wiki/Virat_Kohli"
      //   />
      //   <ClassComp2 
      //   name = "MS Dhoni"
      //   bio = "Mahendra Singh Dhoni is an Indian professional cricketer who plays as a right-handed batter and a wicket-keeper."
      //   image = {dhoniImg}
      //   details= "https://en.wikipedia.org/wiki/MS_Dhoni"

        
      //   />

      //   <ClassComp2
      //   name= "Sachin Tendulkar"
      //   bio = "Sachin Ramesh Tendulkar is an Indian former international cricketer who captained the Indian national team. Often dubbed the God of Cricket, Tendulkar is widely regarded as one of the greatest cricketers in the history of cricket." 
      //   image = {sachinImg}
      //   details = "https://en.wikipedia.org/wiki/Sachin_Tendulkar"/>
      // </div>
      <>
      <IPLScoreBoard />
      </>
    );
  }
}
export default App;
