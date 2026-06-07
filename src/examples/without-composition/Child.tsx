import { useRef } from "react";

export default function Child() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="render-counters">
      <span className="render-badge">
        Child rendered: {renderCount.current}{" "}
        {renderCount.current === 1 ? "time" : "times"}
      </span>
    </div>
  );
}
