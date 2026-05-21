import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
 
export default function BooksCreate() {
  const navigate = useNavigate();
  const [authors, setAuthors] = useState([]);
  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [errors, setErrors] = useState({});
 
  useEffect(() => {
    api.get("/authors/").then(setAuthors);
  }, []);
 
  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "* Please enter name";
    if (!authorId) nextErrors.author = "* Please select author";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    await api.post("/books/", { title, author_id: Number(authorId) });
    navigate("/books");
  }
 
  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Title</label>
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
        {errors.title && <div className="error">{errors.title}</div>}
      </div>
      <div className="field">
        <label>Author</label>
        <select value={authorId} onChange={(event) => setAuthorId(event.target.value)}>
          <option value="">Select author</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id}>{author.name}</option>
          ))}
        </select>
        {errors.author && <div className="error">{errors.author}</div>}
      </div>
      <button className="primary-button">Create</button>
    </form>
  );
}
