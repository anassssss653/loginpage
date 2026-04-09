import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/register", {
      username,
      password,
    });

    alert("User Registered");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2></h2>

      <input onChange={(e) => setUsername(e.target.value)} placeholder="Username" /><br/><br/>
      <input onChange={(e) => setPassword(e.target.value)} placeholder="Password" /><br/><br/>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;