**React.js**
- React is a front-end library.
- It can help us create better UI.
- React follows a component based approach.

**Component**
- It is a function that returns some HTML.

**React Project Setup**

In React to create a project setup, we use *vite* command 

Command: `npm create vite@latest`

```
create-vite v9.4.0
│
◇  Project name:
│  vite-project
│
◇  Select a framework:
│  React
│
◇  Select a variant:
│  JavaScript
│
◇  Which linter to use?
│  ESLint
│
◇  Add Vite DevTools?
│  Yes
│
◇  Install with npm and start now?
│  Yes
```
To run a project, it is dependent on some modules and they're called **dependencies**.

devDependencies are dependencies that dependencies are dependent on.

command: `npm i` installs all the devDependencies in the project.

`package.json` contains information about the dependencies in the project.

`package-lock.json` contains detailed information about the dependencies from the `package.json`.

`node-modules` contains all the installed dependencies in the project.

`public/` contains all the media content of the project.

`.gitignore` contains all the files that are not supposed to be pushed to git.

`eslint.config` it is responsible to configure and execute the project files.

`README.md` documentation for the project.


To run the project,

step 1: Go to the project folder with `cd project-folder`. <br>

step 2: Run command `npm run dev ` <br>

Before 2017 React was using a class based approach, nowadays we use a function based approach.

Knowingly or unknowingly all components are loads inside the `App.jsx`.

React **doesn't keep track of normal variables**, even if the **value is updated** the UI remains **constant**. To overcome this problem we have to declare state variables.

React only keeps track of state variable.

**Steps to Declare State Variable**
1. GET useState Hook.
    - Definition: Hook -> They're features available in React.
2. DECLARE state variables.

```
function App() {
  let[student, setStudent] = useState("Madhan");
  let[age, setAge] = useState("18");


  let name = "Jayanesh";
  function Change() {
    setStudent("Jegadeep");
    name = "Manoj";
    console.log(name);
    setAge("20");
  }
  return(
    <>
    <h1>{student}</h1>
    <h1>{name}</h1>
    <h1>{age}</h1>
    <button onClick={Change}>Change Name</button>
    </>
  );
}
```