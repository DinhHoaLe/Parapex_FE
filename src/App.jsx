import { useState } from "react";
import { callApiPost } from "../servicesAPI";

function App() {
  const [count, setCount] = useState(0);
  const [numberA, setNumberA] = useState(0);
  const [numberB, setNumberB] = useState(0);

  const handleSum = async () => {
    try {
      const res = await callApiPost("sum", {
        numberA,
        numberB,
      });

      setCount(res.result);
      console.log(res.result);
      alert(res.result);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="">
      <input
        type="number"
        defaultValue={0}
        placeholder="Enter number A"
        onChange={(e) => setNumberA(Number(e.target.value))}
      />
      <input
        type="number"
        defaultValue={0}
        placeholder="Enter number B"
        onChange={(e) => setNumberB(Number(e.target.value))}
      />
      <button onClick={() => handleSum()}>SUM</button>

      <div className="" style={{ color: "red", fontWeight: "bold" }}>
        The result is : {count}
      </div>
    </div>
  );
}

export default App;
