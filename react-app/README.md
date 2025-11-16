# React Task Manager

This is the second step in the React Foundations course. Here, we migrate the vanilla JavaScript task manager to React.

## What You'll Learn

- React components and JSX
- React hooks: `useState` and `useEffect`
- Component composition
- Props and event handling in React
- Declarative UI updates

## Key Differences from Vanilla JavaScript

1. **Components**: Instead of manually manipulating the DOM, we use React components
2. **State Management**: `useState` hook manages component state
3. **Side Effects**: `useEffect` hook handles localStorage operations
4. **Declarative**: We describe what the UI should look like, not how to update it

## How to Run

```bash
npm install
npm start
```

The app will open at `http://localhost:3000`

## Key Concepts Demonstrated

1. **useState**: Manages tasks, input value, and filter state
2. **useEffect**: Loads and saves tasks to localStorage
3. **Component Composition**: `TaskItem` is a separate component
4. **Props**: Data flows down from parent to child components
5. **Event Handlers**: Functions passed as props to child components

## Next Steps

Once you understand how React works, you're ready to move to the Next.js version in `../nextjs-app/`.

