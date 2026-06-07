import { useState, useRef, type PropsWithChildren } from "react";

export default function Parent({ children }: PropsWithChildren) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div className="render-counters">
        <span className="render-badge">
          Parent rendered: {renderCount.current}{" "}
          {renderCount.current === 1 ? "time" : "times"}
        </span>
      </div>
      <div className="counter-section">
        <span className="counter">&nbsp;Counter: {count}&nbsp;</span>
        <button className="increment-btn" onClick={() => setCount((c) => c + 1)}>
          Increment
        </button>
      </div>
      {children}
    </div>
  );
}
