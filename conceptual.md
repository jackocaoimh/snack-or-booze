### Conceptual Exercise

Answer the following questions below:

- **What is the purpose of the React Router?**
  
  React Router is a library that enables client-side routing in React applications. It allows developers to create single-page applications (SPAs) with multiple "pages" or views that can be navigated without full page reloads. React Router manages the URL, maps URLs to components, and provides navigation capabilities through components like `Link`, `NavLink`, and programmatic navigation methods.

- **What is a single page application?**
  
  A Single Page Application (SPA) is a web application that loads a single HTML page and dynamically updates the content as the user interacts with the app, without requiring full page reloads. The entire application runs in the browser, and navigation between different views is handled by JavaScript, typically using a routing library like React Router. This provides a smoother, more app-like user experience compared to traditional multi-page applications.

- **What are some differences between client side and server side routing?**
  
  **Client-side routing:**
  - Navigation happens in the browser without full page reloads
  - The server sends the entire application once, and JavaScript handles route changes
  - Faster perceived performance and smoother transitions
  - URLs can be manipulated without server requests
  - Requires JavaScript to be enabled
  - Initial load may be slower due to downloading the entire app bundle
  
  **Server-side routing:**
  - Each route change requires a request to the server
  - Server sends a new HTML page for each route
  - Works without JavaScript
  - Better for SEO as content is available in initial HTML
  - Slower navigation due to full page reloads
  - More server load as each route requires processing

- **What are two ways of handling redirects with React Router? When would you use each?**
  
  1. **`<Redirect>` component**: Used within JSX to conditionally redirect based on component state or props. Good for redirecting after form submissions, authentication checks, or when a resource is not found. Example: `<Redirect to="/login" />` when user is not authenticated.
  
  2. **`useHistory().push()` or `useHistory().replace()`**: Programmatic navigation using the history hook. `push()` adds a new entry to history, while `replace()` replaces the current entry. Best for redirects triggered by user actions, API responses, or programmatic logic. Example: `history.push('/dashboard')` after successful login.

- **What are two different ways to handle page-not-found user experiences using React Router?**
  
  1. **Catch-all route with `<Route>`**: Place a `<Route>` without a `path` prop (or with `path="*"`) at the end of your routes. This will match any unmatched URL and display a 404 component. Example: `<Route><NotFoundPage /></Route>`
  
  2. **`<Redirect>` to a 404 page**: Use a catch-all route that redirects to a dedicated 404 page. Example: `<Route path="*"><Redirect to="/404" /></Route>` or directly render a 404 component in the catch-all route.

- **How do you grab URL parameters from within a component using React Router?**
  
  Use the `useParams()` hook from `react-router-dom`. This hook returns an object containing the URL parameters defined in the route path. For example, if your route is `/items/:id`, you can access the `id` parameter like this:
  
  ```javascript
  import { useParams } from 'react-router-dom';
  
  function ItemComponent() {
    const { id } = useParams();
    // Use id in your component
  }
  ```

- **What is context in React? When would you use it?**
  
  Context is a React feature that allows you to share data across the component tree without passing props down manually at every level (avoiding "prop drilling"). It provides a way to pass data through the component tree without having to pass props down manually through every level.
  
  You would use Context when:
  - You have data that needs to be accessible by many components at different nesting levels
  - You want to avoid prop drilling (passing props through many intermediate components)
  - You have "global" data like themes, user authentication, language preferences, etc.
  - However, Context should be used sparingly as it can make components harder to reuse and test

- **Describe some differences between class-based components and function components in React.**
  
  **Class-based components:**
  - Use ES6 classes and extend `React.Component`
  - Have access to lifecycle methods (componentDidMount, componentDidUpdate, etc.)
  - Use `this.state` and `this.setState()` for state management
  - Require binding of methods in constructors or use arrow functions
  - More verbose syntax
  - Can use refs with `React.createRef()`
  
  **Function components:**
  - Simple JavaScript functions that return JSX
  - Use hooks (useState, useEffect, etc.) for state and lifecycle behavior
  - More concise and easier to read
  - No need for `this` binding
  - Better performance optimizations (React can optimize function components more easily)
  - Hooks allow function components to have the same capabilities as class components
  - Modern React development favors function components

- **What are some of the problems that hooks were designed to solve?**
  
  Hooks were designed to solve several problems:
  
  1. **Reusing stateful logic**: Before hooks, sharing stateful logic between components required higher-order components (HOCs) or render props, which could lead to "wrapper hell" and complex component hierarchies.
  
  2. **Complex class components**: Class components could become difficult to understand with lifecycle methods scattered across the component, making related logic hard to follow.
  
  3. **"Wrapper hell"**: HOCs and render props created deeply nested component trees that were hard to read and maintain.
  
  4. **Confusion with `this`**: Class components required understanding JavaScript's `this` binding, which could be confusing and error-prone.
  
  5. **Organizing related logic**: Related logic in class components was often split across different lifecycle methods (e.g., setup in componentDidMount, cleanup in componentWillUnmount), making it hard to see the full picture of what a component does.
  
  6. **Making components more functional**: Hooks allow developers to use function components while still having access to state, lifecycle, and other React features.