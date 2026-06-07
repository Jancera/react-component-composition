import WithCompositionParent from "./examples/with-composition/Parent";
import WithCompositionChild from "./examples/with-composition/Child";
import WithoutCompositionParent from "./examples/without-composition/Parent";

const withCompositionSnippet = `// App.tsx — Child is created outside Parent
<Parent>
  <Child />
</Parent>

// Parent.tsx — renders whatever is passed in
export default function Parent({ children }: PropsWithChildren) {
  const [count, setCount] = useState(0);
  return <div>{children}</div>;
}`;

const withoutCompositionSnippet = `// Parent.tsx — Child is created inside Parent's render
import Child from "./Child";

export default function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Child />
    </div>
  );
}`;

export default function App() {
  return (
    <main>
      <h1>Component Composition</h1>
      <p className="subtitle">
        Increment the counter and watch the render counts. Open React DevTools
        to see component highlights.
      </p>

      <div className="examples-grid">
        <div className="example-card">
          <span className="example-title with-composition">With Composition</span>
          <WithCompositionParent>
            <WithCompositionChild />
          </WithCompositionParent>
          <pre className="code-snippet">
            <code>{withCompositionSnippet}</code>
          </pre>
        </div>

        <div className="example-card">
          <span className="example-title without-composition">
            Without Composition
          </span>
          <WithoutCompositionParent />
          <pre className="code-snippet">
            <code>{withoutCompositionSnippet}</code>
          </pre>
        </div>
      </div>
    </main>
  );
}
