# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Consider adding or updating a section in the `README.md` or a `CONTRIBUTING.md` guide that explains:

*   **Project Structure:** Clearly define the role of `index.html` as the entry point for the SPA.
*   **Application Bootstrapping:** Explain how the `<div id="root"></div>` serves as the mount point for the JavaScript framework (e.g., React, Vue) and how `<script type="module" src="/src/main.jsx"></script>` loads the application's main JavaScript bundle.
*   **Basic HTML Structure:** Remind contributors of the essential HTML elements (`<html>`, `<head>`, `<body>`) required for a valid web page.

### 📊 Score Object
```json
{
  "quality": 1,
  "security": 5,
  "docs": 3
}
```