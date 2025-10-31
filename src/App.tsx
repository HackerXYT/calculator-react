import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./Calculator.css";

import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";

export const DefaultDemo = ({ num, onClick }) => {
  return (
    <Button onClick={onClick} color="secondary" id={`num-${num}`} size="md">
      {num}
    </Button>
  );
};

function findSymbol(str) {
  const symbols = ["+", "-", "/", "*"];

  for (let sym of symbols) {
    if (str.includes(sym)) {
      return sym;
    }
  }

  return null;
}

function App() {
  let [value, setValue] = useState("");
  const AddNumber = (number) => {
    if (value[0] === "0") {
      if (number === "0") {
        return;
      }
      setValue(number);
    } else {
      setValue((prev) => prev + number);
    }
  };

  const AddSymbol = (symbol) => {
    setValue((prev) => prev + symbol);
  };
  const Calculate = () => {
    const pattern = /\d+[+\-*/]\d+|[+\-*/]\d+/g;
    console.log(value);
    const matches = value.match(pattern);
    if (matches) {
      let latestCalc = null;
      matches.forEach((calc) => {
        const symbol = findSymbol(calc);
        if (symbol) {
          const each_number = calc.split(symbol);
          const operations = {
            "+": (a, b) => a + b,
            "-": (a, b) => a - b,
            "*": (a, b) => a * b,
            "/": (a, b) => a / b,
          };

          const a = each_number[0] !== "" ? Number(each_number[0]) : latestCalc;
          const b = Number(each_number[1]);
          console.log("a:", a, "b:", b, "latest:", latestCalc);
          const result = operations[symbol](a, b);

          latestCalc = result;
        } else {
        }
      });
      setValue(String(latestCalc));
    } else {
      console.warn("No Calculations Found.");
    }
  };
  const RemoveLastChar = () => {
    console.log(value);
    setValue(value.slice(0, -1));
  };

  return (
    <div className="mainFlex">
      <div className="mainRow">
        <div className="mainFlex">
          <Input
            className="resultOptions"
            label=""
            placeholder="0"
            value={value}
            onChange={(e) => setValue(e.target.value)} // allows manual typing too
          />
          <div className="mainRow">
            <DefaultDemo num="7" onClick={() => AddNumber("7")} />
            <DefaultDemo num="8" onClick={() => AddNumber("8")} />
            <DefaultDemo num="9" onClick={() => AddNumber("9")} />
          </div>
          <div className="mainRow">
            <DefaultDemo num="4" onClick={() => AddNumber("4")} />
            <DefaultDemo num="5" onClick={() => AddNumber("5")} />
            <DefaultDemo num="6" onClick={() => AddNumber("6")} />
          </div>
          <div className="mainRow">
            <DefaultDemo num="1" onClick={() => AddNumber("1")} />
            <DefaultDemo num="2" onClick={() => AddNumber("2")} />
            <DefaultDemo num="3" onClick={() => AddNumber("3")} />
          </div>
          <div className="mainRow full">
            <DefaultDemo num="0" onClick={() => AddNumber("0")} />
          </div>
        </div>
        <div className="mainFlex">
          <DefaultDemo num="+" onClick={() => AddSymbol("+")} />
          <DefaultDemo num="-" onClick={() => AddSymbol("-")} />
          <DefaultDemo num="*" onClick={() => AddSymbol("*")} />
          <DefaultDemo num="/" onClick={() => AddSymbol("/")} />
          <DefaultDemo num="R" onClick={() => RemoveLastChar()} />
        </div>
      </div>
      <Button
        onClick={Calculate}
        color="secondary"
        className="widthCustom"
        size="md"
      >
        Calculate
      </Button>
    </div>
  );
}

export default App;
