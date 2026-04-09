import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/login", {
      username,
      password,
    });

    setMsg(res.data.message);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2></h2>

      <input onChange={(e) => setUsername(e.target.value)} placeholder="Username" /><br/><br/>
      <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" /><br/><br/>

      <button onClick={handleLogin}>Login</button>

      <p>{msg}</p>
    </div>
  );
}

export default Login;