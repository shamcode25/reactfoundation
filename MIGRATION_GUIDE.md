# Migration Guide

This guide explains how to migrate from one version of the app to the next, highlighting the key concepts and changes at each step.

## From Vanilla JavaScript to React

### Key Changes

1. **DOM Manipulation → Declarative UI**
   - **Before**: Manually create and update DOM elements with `innerHTML` and event listeners
   - **After**: Describe UI with JSX, React handles DOM updates

2. **State Management**
   - **Before**: Global variables (`let tasks = []`)
   - **After**: React `useState` hook for component state

3. **Event Handling**
   - **Before**: `addEventListener` and inline `onclick` handlers
   - **After**: React event handlers (`onClick`, `onChange`)

4. **Component Structure**
   - **Before**: Single file with functions
   - **After**: Components (`App`, `TaskItem`) with props

### Code Comparison

**Vanilla JS (app.js):**
```javascript
function renderTasks() {
    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item">
            <input type="checkbox" onchange="toggleTask(${task.id})">
            <span>${task.text}</span>
        </li>
    `).join('');
}
```

**React (App.js):**
```jsx
{filteredTasks.map(task => (
    <TaskItem
        key={task.id}
        task={task}
        onToggle={toggleTask}
        onDelete={deleteTask}
    />
))}
```

### Benefits

- **Reusability**: Components can be reused
- **Maintainability**: Clear separation of concerns
- **Performance**: React optimizes DOM updates
- **Developer Experience**: Better tooling and debugging

---

## From React to Next.js

### Key Changes

1. **Project Structure**
   - **Before**: `src/` directory with `App.js`
   - **After**: `pages/` directory for routing, `components/` for reusable components

2. **Styling**
   - **Before**: Global CSS or CSS-in-JS
   - **After**: CSS Modules (`.module.css`) for scoped styles

3. **Routing**
   - **Before**: Single page application (SPA)
   - **After**: File-based routing (`pages/index.js` = `/`)

4. **SEO & Meta Tags**
   - **Before**: Static `<title>` in `public/index.html`
   - **After**: Dynamic `<Head>` component per page

### Code Comparison

**React (App.js):**
```jsx
import './App.css';

function App() {
    return <div className="container">...</div>;
}
```

**Next.js (pages/index.js + CSS Modules):**
```jsx
import styles from '../styles/Home.module.css';

export default function Home() {
    return <main className={styles.main}>...</main>;
}
```

### Benefits

- **File-based Routing**: No routing configuration needed
- **CSS Modules**: Scoped styles prevent conflicts
- **Better SEO**: Server-side rendering capabilities
- **Optimization**: Automatic code splitting and optimization
- **Production Ready**: Built-in optimizations for production

---

## Learning Path

1. **Start with Vanilla JS** if you're new to JavaScript or want to understand the fundamentals
2. **Move to React** when you understand DOM manipulation and want to learn component-based development
3. **Advance to Next.js** when you're comfortable with React and want production-ready features

Each step builds on the previous one, so you can see how the same functionality is implemented differently at each level.

