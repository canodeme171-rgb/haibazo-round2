import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
 
export default function ReviewsCreate() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [bookId, setBookId] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});
 
  useEffect(() => {
    api.get("/books/").then(setBooks);
  }, []);
 
  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!bookId) nextErrors.book = "* Please select book";
    if (!content.trim()) nextErrors.content = "* Please enter review";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    await api.post("/reviews/", { book_id: Number(bookId), content });
    navigate("/reviews");
  }
 
  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Book</label>
        <select value={bookId} onChange={(event) => setBookId(event.target.value)}>
          <option value="">Select book</option>
          {books.map((book) => (
            <option key={book.id} value={book.id}>{book.title}</option>
          ))}
        </select>
        {errors.book && <div className="error">{errors.book}</div>}
      </div>
      <div className="field">
        <label>Review</label>
        <textarea value={content} onChange={(event) => setContent(event.target.value)} />
        {errors.content && <div className="error">{errors.content}</div>}
      </div>
      <button className="primary-button">Create</button>
    </form>
  );
}
