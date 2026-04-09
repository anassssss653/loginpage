import React, { useState } from "react";
import Login from "./login";
import Register from "./Register";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">
      <div className="card">
        <h2>{isLogin ? "Login" : "Register"}</h2>

        {isLogin ? <Login /> : <Register />}

        <p onClick={() => setIsLogin(!isLogin)} className="toggle">
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default App;