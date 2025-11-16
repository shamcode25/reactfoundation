# Quick Start Guide

Get up and running with each version of the Task Manager app.

## Prerequisites

Make sure you have **Node.js 20.12.0 or later** installed:

```bash
node --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/).

---

## 1. Vanilla JavaScript App

**No installation required!**

1. Navigate to the vanilla-js-app directory:
   ```bash
   cd vanilla-js-app
   ```

2. Open `index.html` in your web browser
   - Double-click the file, or
   - Right-click → Open With → Your Browser

That's it! The app runs entirely in the browser with no build step.

---

## 2. React App

1. Navigate to the react-app directory:
   ```bash
   cd react-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically reload when you make changes.

---

## 3. Next.js App

1. Navigate to the nextjs-app directory:
   ```bash
   cd nextjs-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically reload when you make changes.

---

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you'll see an error. You can:

- Stop the other application using port 3000, or
- For React: Set `PORT=3001 npm start` (or any other port)
- For Next.js: The dev server will automatically try the next available port

### Module Not Found Errors

If you see module not found errors:

1. Delete `node_modules` folder
2. Delete `package-lock.json` (if it exists)
3. Run `npm install` again

### Browser Compatibility

All apps work in modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Next Steps

Once you have each app running:

1. **Explore the code** - Compare how the same functionality is implemented differently
2. **Make changes** - Try modifying the code to see how it works
3. **Read the READMEs** - Each app has its own README with learning objectives
4. **Check the Migration Guide** - See `MIGRATION_GUIDE.md` for detailed comparisons

Happy learning! 🚀

