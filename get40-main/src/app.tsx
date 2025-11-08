import type { JSX } from "preact";
import { useState } from "preact/hooks";

function App() {
  const [color, setColor] = useState("white");

  const handleChange = (event: JSX.TargetedEvent<HTMLInputElement, Event>) => {
    setColor(event.currentTarget.value);
  };

  const changeColor = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id! },
      func: (selectedColor: string) => {
        document.body.style.backgroundColor = selectedColor;
      },
      args: [color],
    });
  };

  return (
    <div style={{ width: 220, padding: 12, textAlign: "center" }}>
      <h3>Change Page Color</h3>
      <input
        type="color"
        value={color}
        onChange={handleChange}
        style={{ width: "100%", height: "2rem", marginBottom: "10px" }}
      />
      <button
        onClick={changeColor}
        style={{ width: "100%", padding: "6px", cursor: "pointer" }}
      >
        Apply
      </button>
    </div>
  );
}

export default App;
