import React from "react";
import "./Code.css"; // optional for styling

const Code = () => {
  return (
    <div className="code-page">
      <h1>My Code</h1>
      <p>Here is my code:  App.js</p>

      <pre className="code-block">
        <code>
{`import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Code from "./components/Code";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="nav">
        <h2 className="logo">Fettuma.</h2>
        <div className="links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/Code" className="nav-link">Code</Link>
        </div>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Code" element={<Code />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;`}
        </code>
      </pre>
    </div>
  );
};

export default Code;
