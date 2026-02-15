import React, { useState } from "react";
import API from "../api/api";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [passwordHash, setPasswordHash] = useState("");
  const [role, setRole] = useState("User");

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        email,
        passwordHash,
        role,
      });

      alert("Registered Successfully");
    } catch {
      alert("Error registering");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={e => setPasswordHash(e.target.value)}
      />
      <select onChange={e => setRole(e.target.value)}>
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
