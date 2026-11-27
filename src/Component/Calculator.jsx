import React, { useState } from "react";
import "./Calculator.css";
const Calculator = () => {
    const [input,setInput]=useState("");
    function calculate() {
     try {
      if (!/^[0-9+\-*/%.() ]+$/.test(input)) {
        setInput("Error");
        return;
      }

      setInput(eval(input).toString());
     } catch {
      setInput("Error");
    }
}
  return (
    <div>
      <main className="main">
        <section className="sec1">
          <h2 className="cal">CALCULATOR</h2>
          <div className="text">
            <input type="text" value={input} />
          </div>
          <aside className="buttons">
            <div className="row1">
              <button onClick={() =>setInput(input.slice(0, -1))}>x</button>
              <button onClick={()=>setInput("")}>AC</button>
              <button onClick={()=>setInput(input + "%")}>%</button>
              <button onClick={()=>setInput(input + "/")}>/</button>
            </div>
            <div className="row1">
              <button onClick={()=>setInput(input + "7")}>7</button>
              <button onClick={()=>setInput(input + "8")}>8</button>
              <button onClick={()=>setInput(input + "9")}>9</button>
              <button onClick={()=>setInput(input + "*")}>*</button>
            </div>
            <div className="row1">
              <button onClick={()=>setInput(input + "4")}>4</button>
              <button onClick={()=>setInput(input + "5")}>5</button>
              <button onClick={()=>setInput(input + "6")}>6</button>
              <button onClick={()=>setInput(input + "-")}>-</button>
            </div>
            <div className="row1">
              <button onClick={()=>setInput(input + "1")}>1</button>
              <button onClick={()=>setInput(input + "2")}>2</button>
              <button onClick={()=>setInput(input + "3")}>3</button>
              <button onClick={()=>setInput(input + "+")}>+</button>
            </div>
            <div className="row1">
              <button onClick={()=>setInput(input + "00")}>00</button>
              <button onClick={()=>setInput(input + "0")}>0</button>
              <button onClick={()=>setInput(input + ".")}>.</button>
              <button onClick={calculate}>=</button>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
};

export default Calculator;
