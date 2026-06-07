# React Component Composition

A minimal interactive demo showing how passing children as props prevents unnecessary re-renders, compared to calling child components directly inside a parent's render function.

Built as a companion to an article on component composition in React.

## The Concept

When a parent component re-renders (e.g. its state changes), any component called **inside** its render function also re-renders — even if nothing about that child changed.

Passing the child in from **outside** as `children` breaks this coupling. React already has the child's element; it doesn't need to recreate it.

| | With Composition | Without Composition |
|---|---|---|
| Page loads | Parent: 1, Child: 1 | Parent: 1, Child: 1 |
| Increment ×3 | Parent: 4, **Child: 1** | Parent: 4, **Child: 4** |

## Project Structure

```
src/
  examples/
    with-composition/
      Parent.tsx    # accepts PropsWithChildren, renders {children}
      Child.tsx     # tracks its own render count
    without-composition/
      Parent.tsx    # imports and renders Child directly
      Child.tsx     # tracks its own render count
  App.tsx
  index.css
```

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), increment the counters, and watch the render counts. For the full picture, open **React DevTools → Components** and enable **"Highlight updates when components render"** — you'll see exactly which components flash on each increment.

## Tech Stack

- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
