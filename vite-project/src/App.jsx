import Watches from "./components/Watches";
import Mobiles from "./components/Mobiles";
import { useState } from "react";

function App() {
  let[student, setStudent] = useState("Madhan");
  let[age, setAge] = useState("18");


  let name = "Jayanesh";
  function Change() {
    setStudent("Jegadeep");
    name = "Manoj";
    console.log(name);
    setAge("20");
  }
  return(
    <>
    <h1>{student}</h1>
    <h1>{name}</h1>
    <h1>{age}</h1>
    <button onClick={Change}>Change Name</button>
    </>
  );
}

export default App;