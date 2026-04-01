import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      let expression = input
        .replace(/sin/g, "Math.sin")
        .replace(/cos/g, "Math.cos")
        .replace(/tan/g, "Math.tan")
        .replace(/log/g, "Math.log10")
        .replace(/√/g, "Math.sqrt")
        .replace(/π/g, "Math.PI");

      setInput(eval(expression).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => setInput("");
  const backspace = () => setInput((prev) => prev.slice(0, -1));

  return (
    <div className="calculator">
      <input type="text" value={input} readOnly />

      <div className="buttons">

        {/* Scientific Row */}
        <button onClick={() => handleClick("sin(")}>sin</button>
        <button onClick={() => handleClick("cos(")}>cos</button>
        <button onClick={() => handleClick("tan(")}>tan</button>
        <button onClick={() => handleClick("log(")}>log</button>

        <button onClick={() => handleClick("√(")}>√</button>
        <button onClick={() => handleClick("(")}>(</button>
        <button onClick={() => handleClick(")")}>)</button>
        <button onClick={() => handleClick("π")}>π</button>

        {/* Controls */}
        <button className="control" onClick={clear}>C</button>
        <button className="control" onClick={backspace}>⌫</button>
        <button className="operator" onClick={() => handleClick("/")}>÷</button>
        <button className="operator" onClick={() => handleClick("*")}>×</button>

        {/* Numbers */}
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button className="operator" onClick={() => handleClick("-")}>−</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button className="operator" onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>

        <button className="zero" onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>

        <button className="equals" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Calculator;