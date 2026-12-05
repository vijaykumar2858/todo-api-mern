Code Meaning

- <FLOW: Browser → index.html → main.jsx → App.jsx → Todo interface
  And the css styling works alongside the components:

index.css — global appearance.
App.css — component-specific appearance, if used.

Other files support development, dependencies, configuration, and assets.

1. > onClick={handleClick}

- Pass the function;
- React calls it on click. We use it everytime.

2. > onClick={handleClick()}

- Call the function
- Call immediately during rendering. Rarely used

3. > onClick={() => handleClick()}

- passes a new function that calls handleClick later.

4. > onClick={() => showTask("Learn Java")}

- Pass a function that supplies an argument

4. > setCount((prevCount) => prevCount + 1);
   > Functional update: when we use prev => prev + 1

5. > setCount(0) : Direct update

- uses When you want to set a fixed, specific value regardless of what the current state is.

6. > {" "} - one char space between things in jsx

7. tasks.map((taskItem) => {
   taskItem === editTask ? task.trim() : taskItem;
   });

Problem: When using {} in an arrow function, you must use return to return a value.Without return, each callback returns undefined.

Sol 1: Explicit return:

tasks.map((taskItem) => {
return taskItem === editTask ? task.trim() : taskItem;
});

Sol 2: Implicit return:

tasks.map((taskItem) =>
taskItem === editTask ? task.trim() : taskItem
);

Conclusion: {} → Explicit return required.
No {} → Expression is returned automatically.

8. > e.preventDefault()

- used to stop an event's default browser behavior so you can handle it yourself using JavaScript.

- e.g. Without : form submit btn click - reload page & current work dissapear
  With: prevent the page from load and give time to perform action that required like give time to execute handleAddTask()

9. > React Hooks:

> 1. useEffect:

- Handles side effects — things that happen after React renders the UI.
- It runs code after the component renders.
- Manages what happens to elements/components when they render/clicked/changed/fetching/settimeout etc.

> Dependency Array in useEffect:

> A. No dependency array

useEffect(() => {
console.log("Effect ran");
});

- Runs after every render.

> B. Empty dependency array

useEffect(() => {
console.log("Effect ran");
}, []);

- Runs after the initial mount or say once.

> C. [array] dependency array

useEffect(() => {
console.log(tasks);
}, [array]);

- Runs after the initial mount and again when array changes.

> Conclusion:
>
> 1. Mount: The component appears on the page for the first time.

> 2. Unmount: The component is removed from the page.

> 3. Re-render: React runs/renders your App component again because its state or props changed.

> 4. Effect execution: React runs your effect after rendering when its dependencies have changed (or on the initial mount).

> 2. useRef:

- Stores a mutable value between renders.
- Changing ref.current does not trigger a re-render.
- Can reference DOM elements for operations such as focusing an input.
- Common use : DOM access, timer IDs, mutable values
  > Code:
  > const inputElement = useRef();

useEffect(() => {
inputElement.current.focus();
}, []);

> 3. useMemo:

- It is a React Hook that caches the result of a calculation between renders. React recalculates the value when one of its dependencies changes.
- Suppose your Todo app has 1,000 tasks, and you want to calculate how many tasks are incomplete. and we know calculation depends on tasks.
  > concept:
- Without useMemo: The calculation runs on every render, even if tasks hasn't changed.
- With useMemo: React reuses the cached result when the dependencies haven't changed.
  > example:
- If isVisible changes but tasks doesn't, React can reuse the previous count.
- If tasks changes, React recalculates the count.
  > Code:
  > const incompleteTaskCount = useMemo(() => pendingTaskCount(), [tasks]);

> 4. useCallback

- Like useMemo: caches a calculated value.
- Similarly useCallback: caches a function reference.
- useCallback helps you cache a function reference between renders, as long as its dependencies haven't changed.
- NOTE: React state setter functions such as setTask and setEditTodo have stable references. They don't change between renders. They cant come under dependency array.

> Code:It must stored inside var
> Syntax: var = (callback fn, dependency array)
> const handleEditTask = useCallback((todoToEdit) => {

    setEditTodo(todoToEdit);
    setTask(todoToEdit.task);

}, []);

> 5. useContext

- React Context is a way to manage state globally.
- It can be used together with the useState Hook to share state between deeply nested components more easily than with useState alone.

> Problem: "Prop drilling" : Without Context

- State should be held by the highest parent component in the stack that requires access to the state.
- To illustrate, we have many nested components. The component at the top and bottom of the stack need access to the state.
- To do this without Context, we will need to pass the state as "props" through each nested component. This is called "prop drilling".

> Solution: Create Context : With Context

# 3 things required:

> 1. Create Context

- Establishes a context for sharing a particular value.

# const UserContext = createContext();

> 2. Context Provider: Provide a value

- A Context Provider makes the value available to components within its scope.
- Wrap child components in the Context Provider and supply the state value.
- return (
  <UserContext.Provider value={user}>
  --- Child Components ---
  </UserContext.Provider>
  );

> 3. Consume Context

- A component calls useContext to access that value.
- In order to use the Context in a child component, we need to access it using the useContext Hook.

# const user = useContext(UserContext);

> How Data Flows

> 1. Providing data:

AuthProvider → AuthContext.Provider → Descendant components

> 2. Updating data:

Consuming component → Calls a setter function → AuthProvider state changes → React updates affected consumers

> 6. Custom hooks:

- You can make your own Hooks!
- When you have components that can be used by multiple components, we can extract that component into a custom Hook.
- Custom Hooks start with "use". Example: useFetch.

# example:

- Suppose we are fetching data from a URL and displaying it. The logic behind the fetch may be needed in other components as well, so we will turn that into a custom Hook. Move the fetch logic to a new file to be used as a custom Hook. The file name must start with use, and end with .js, and be placed in the same directory as the component. We will name the file useFetch.js.

> Code: Custom Hook
> useFetch.js
> import { useState, useEffect } from "react";

const useFetch = (url) => {
const [data, setData] = useState(null);

useEffect(() => {
fetch(url)
.then((res) => res.json())
.then((data) => setData(data));
}, [url]);

return [data];
};

export default useFetch;

- Now we can import this Hook, and use it in any other component
  > Code:

# import useFetch from "./useFetch";

# const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");

> Note: A custom Hook shares logic, not state between components. Means we have to update the state by own.
> Solution:

- How can components share the same state?
- React provides other approaches, including:
  A. Lifting state up: Keep shared state in a common parent and pass it through props.
  B. Context API: Make shared state available to descendant components without passing it through every intermediate component.

10. Effect Cleanup(useEffect):

- It stops or releases resources created by an effect when they are no longer needed.
- e.g. Stop timers (clearInterval, clearTimeout).

- useEffect(() => {
  // Setup
  const timer = setInterval(() => {
  console.log("Hello");
  }, 1000);

  // Cleanup
  return () => {
  clearInterval(timer);
  };
  }, []);

- Sequence: cleanup the previous effect → run the new effect.

11. > fetch() api: It require 3 things:
    > A. fetch()

- Sends an HTTP request and receives the response.

> B. useEffect()

- Runs the API-fetching logic at the appropriate time, such as when the component mounts.

> C. useState()

- Stores the retrieved data so React can display it and update the UI when it changes.

> D. 2 Ways to use: Either async-await OR .then()-catch()

> | E.                      | Expression                  | What you get |
> | ----------------------- | --------------------------- | ------------ |
> | `fetch(url)`            | A Promise                   |
> | `await fetch(url)`      | A `Response` object         |
> | `await response.json()` | The parsed JavaScript value |

12. > Shorthand: When we use one word for both var and value when their names are same:

> Uses: A. Boolean props:

- <TodoForm isDisabled />
- Equivalent to isDisabled={true}.

> B. Passing variables — use the full syntax

- <TodoForm task={task} setTask={setTask} />

> C. JavaScript object destructuring

- const task = "Learn React";
- const todo = { task };
- Here, { task } is shorthand for { task: task }.

> 13. React Router: <Link>
>     A. Normal HTML link <a>:

- You click the Signup link. The browser requests a new page from the server. The browser reloads the page, including its HTML, CSS, and JavaScript resources as needed. The existing page's in-memory React state is lost.

> B. React Router's <Link>:

- You click the Signup link. React Router updates the URL and displays the Signup component. The browser doesn't reload the entire webpage. The existing React application stays running, although components may unmount and mount, and their local state may reset.

> Conclusion:

# Normal link: Like restarting an application to open another screen.

# React Router: Like switching screens inside an already-running application.

- React Router is a library that works with React.
- React builds your user interface.
- React Router manages navigation between different views of that interface.
- Routing connects a URL to the component that should be displayed.
  > example:
  > URL Component to display
  > /login Login
  > /signup Signup
  > /todos TodoList

> C. BrowserRouter:
> -It is a router component that uses the browser's URL and History API to manage client-side navigation. Think of it as the foundation of routing in your application.

> How to use: you place BrowserRouter around the part of your application that needs routing.

# Component Purpose

BrowserRouter Enables browser-based routing.
Routes Groups your route definitions and selects the best match.
Route Associates a URL path with a component.
Link Navigates to another route without a full-page reload.
NavLink Similar to Link, but can also identify the active route.

> Note: BrowserRouter enables routing; Routes and Route define which component appears at a URL.

> 14. Navigation in React Router
>     A. Need :

- Suppose your Todo application has three pages:
  / → Home page
  /todos → Todo page
  /login → Login page

Users need a way to move between these pages. For that we defined Routes and route but they only tell the browser that this url --> this page/component. But is user always going to enter url, ofcourse not. That why we show btns like home, about, todos, profile with links and when we click they auto enter the url then url show page.

> B. components for navigation: Link and NavLink.

- They both provides a clickable way to navigate to a URL.

# Link vs NavLink:

> Link: It will only take you to the destination.

> NavLink: It will also take you to the destination. It also tracks whether its destination is active.

- Suppose At the top of the application, you display a navigation bar:
  Home | Todos | Profile
  When the user visits /todos, you want to highlight the todos. same for Home & Profile.

- When the current URL matches /todos, the Todos NavLink automatically receives an active state. You can use this state to apply different styling to make it highlight.

- where in Link we have to maintain the active state by own.

# How does NavLink know which route is active?

- when the user visits: http://localhost:5173/todos React Router knows the current pathname is /todos.
- Each NavLink compares its destination url with the current url and determines whether it is active.

# Conclusion:

> Route answers: What should appear at this URL?
> Link answers: How can the user navigate to this URL?
> NavLink answers: How can the user navigate there and identify the currently active route?

# style and isActive

> style: we use active state from navlink to style/highlight the component/element.

- style is a prop used only inside navlink.
- style prop can accept a function. The function must return a CSS style object so React knows which styles to apply.
- But this styles are aplied only if isActive means active state is true.
- So React Router calls that function and passes it an object containing information such as isActive.

# e.g {isActive: true, isPending: false, isTransitioning: false}

> Two ways to access this info
> A. (isActive): Without curly braces means taking complete obj where obj coming from react-router in-built.
> B. ({isActive}): Destructing: means taking obj key direct instead of complete obj

> CODE:
<NavLink
  to="/todos"
  style={({ isActive }) => {
    console.log(isActive);
    return { color: isActive ? "red" : "blue" };
  }}
>
  Todos{" "}
</NavLink>;

> C. useNavigate:React Router hook
- Link, NavLink: The user initiates navigation by clicking a link.
- > useNavigate: 
- Your JavaScript initiates navigation by calling a function when a condition is satisfied. where we write the condition inside fn.
- It gives a way decide when to navigate instead of just navigate by click
- Login succeeds → navigate to /todos.
- Login fails → stay on the Login page and display an error.

# Uses: 
- Used when navigation is depend on a condition or success of anything.
- Used when calling api requets because either success or fails so we only navigate when request is successful.
- Used in browser history. Means Back button: imagine the user opens a Todo's details page and wants to return to the previous page. The navigation function can move backward through the browser history instead of navigating to a specific URL. This can be useful for Back buttons inside your application.

> D. <Outlet /> - This componet tells where to render the child route's content in parent component.
- suppose we put it inside parent component where we want to render child component.

# Code:
# Parent Comonent: 
export function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <nav>
        <NavLink to="/dashboard/profile">Profile</NavLink>{" "}
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

# Nested Routes:
<Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
</Route>

> E. useParams:React Router hook
- Using it we can access dynamic values from the current URL.
- Instead of creating a separate route for every Todo, you can define a route with a dynamic parameter.
- e.g /todos/:id --> :id is a dynamic route parameter. When a user visits /todos/101, the parameter's value is 101
- Important: Route parameters are strings, even when they contain numbers.

> Use: 
- user clicks on a particular Todo to view its details. Your application needs to know which Todo the user selected. Your component can use that ID to identify and show the relevant Todo on UI.

# Code:
# 1. Single params:
export default function Post() {
  let params = useParams();
  return <h1>Post: {params.postId}</h1>;
}

<Route path="/posts/:postId" element={<Post />} />;

# 2. Multiple params:
> Route: "/posts/:postId/comments/:commentId";

export default function Post() {
  let params = useParams();
  return (
    <h1>
      Post: {params.postId}, Comment: {params.commentId}
    </h1>
  );
}

> F. Navigate VS useNavigate
# A. Navigate — declarative navigation: React Component
- Navigate is a component that redirects during rendering.
- Use it when navigation depends on a condition during rendering.
- USED in : Protected Route
> Code:
-  if (!isAuthenticated) {
    return <Navigate to="/auth/login" />;
  }

# B. useNavigate — programmatic navigation
- Use it when you want to navigate after an event or an operation.
- USED in : After login, logout, or form submission
> Code: 
- usenavigate("/todos");



