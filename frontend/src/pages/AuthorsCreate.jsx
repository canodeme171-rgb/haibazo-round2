import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
 
export default function AuthorsCreate() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
 
  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setError("* Please enter name");
      return;
    }
    await api.post("/authors/", { name });
    navigate("/authors");
  }
 
  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={(event) => setName(event.target.value)} />
        {error && <div className="error">{error}</div>}
      </div>
      <button className="primary-button">Create</button>
    </form>
  );
}
