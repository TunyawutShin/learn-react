import { useRef, useState } from "react";

function BmiText({ bmi }) {
  if (bmi === 0) return null; 
  if (bmi < 18.5) return (<><h1>Underweight</h1>
  <img src="" width={200}/></>);
  if (bmi > 30) return (<><h1>Overweight</h1>
  <img src="" width={200}/></>);
  return (<><h1>Normal</h1>
  <img src="" width={200}/></>);
}

export default function Bmi() {
  const W_InputRef = useRef(null);
  const H_InputRef = useRef(null);
  const [bmi, setBmi] = useState(0.0);

  function CalculateBmi() {
    let w = parseFloat(W_InputRef.current.value);
    let h = parseFloat(H_InputRef.current.value) / 100;
    if (w > 0 && h > 0) {
      setBmi(w / (h * h));
    } else {
      setBmi(0.0); 
    }
  }

  return (
    <>
      <div>
        Weight: <input ref={W_InputRef} type="number" /> kg.
      </div>
      <div>
        Height: <input ref={H_InputRef} type="number" /> cm.
      </div>
      <button onClick={CalculateBmi}>Calculate</button>
      <div>
        Bmi: {bmi.toFixed(2)}
      </div>
      <BmiText bmi={bmi} />
    </>
  );
}