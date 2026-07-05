import Card1 from "./components/Card1";
import Card2 from "./components/Card2";
import jaiVP from "./assets/jvp.jpg";
import suntemp from "./assets/suntem.jpg";
import GWL from "./assets/GF.jpg";

const App = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
      {/* <Card1 />
      <Card1 />
      <Card1 /> */}
      <Card2
        pic={GWL}
        name="Gwalior Fort"
        description="The Fort of Gwalior or Gwalior Fort is a 6th-century hill fort in Gwalior, India. Mughal Emperor Babur described it as the pearl amongst the fortresses of Hind and not even the winds could touch its masts due to its grandeur and magnificence"
      />
      <Card2
        pic={suntemp}
        name="SUN TEMPLE"
        description="Konark Sun Temple is a 13th-century CE Hindu Sun temple at Konark about 35 kilometres northeast from Puri city on the coastline in Puri district, Odisha, India."
      />
      <Card2
        pic={jaiVP}
        name="JAI VILAS PALACE"
        description="The Jai Vilas Palace is a nineteenth-century palace in Gwalior, India. It was built in 1874 by Jayajirao Scindia, the Maharaja of Gwalior in the British Raj."
      />
    </div>
  );
};
export default App;
