import Watches from "./components/Watches";
import Mobiles from "./components/Mobiles";
import Offers from "./components/Offers";
import { useState } from "react";

function App() {
  return(
    <>
    <Mobiles />
    <Offers />
    <Watches />
    </>
  );
}

export default App;