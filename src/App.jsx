
import { useState } from "react";
import "./App.css";

export default function App() {
  // --- State ---
  const [systemPIN, setSystemPIN] = useState("1234567890");
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState("INPUT CODE");
  const [mode, setMode] = useState("normal"); // normal or changePin
  const [pinStep, setPinStep] = useState(0); // 0 idle, 1 verify, 2 new PIN

  // --- Keypad buttons in 3x5 grid ---
  const buttons = [
    "7","8","9",
    "4","5","6",
    "1","2","3",
    "RESET","0","ENTER",
    "NAME","SUBJ","PIN"
  ];

  // --- Handle button press ---
  const handlePress = (value) => {
    if (value === "RESET") {
      setInput("");
      setDisplay("INPUT CODE");
      setMode("normal");
      setPinStep(0);
      return;
    }

    if (value === "NAME") {
      setDisplay("JOSHUA O. PARUNGAO");
      return;
    }

    if (value === "SUBJ") {
      setDisplay("CPEITEL3");
      return;
    }

    if (value === "PIN") {
      setMode("changePin");
      setPinStep(1);
      setInput("");
      setDisplay("ENTER CURRENT CODE");
      return;
    }

    if (value === "ENTER") {
      if (mode === "normal") {
        if (input === systemPIN) setDisplay("OPEN");
        else setDisplay("LOCKED");
        setInput("");
      } else if (mode === "changePin") {
        if (pinStep === 1) {
          if (input === systemPIN) {
            setPinStep(2);
            setDisplay("ENTER NEW CODE");
            setInput("");
          } else {
            setDisplay("INVALID CODE");
            setInput("");
          }
        } else if (pinStep === 2) {
          if (input.length >= 8) {
            setSystemPIN(input);
            setDisplay("CHANGE CODE SUCCESSFUL");
            setMode("normal");
            setPinStep(0);
            setInput("");
          } else {
            setDisplay("CODE SHOULD BE 8 DIGITS");
            setInput("");
          }
        }
      }
      return;
    }

    // Number buttons → real-time display
    if (input.length < 20) {
      setInput(input + value);
      setDisplay(input + value);
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div className="app">
        {/* Display */}
        <div className="display">
          {display}
        </div>
        {/* Keypad */}
        <div className="keypad">
          {buttons.map((btn, i) => (
            <button
              key={btn + i}
              onClick={() => handlePress(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}